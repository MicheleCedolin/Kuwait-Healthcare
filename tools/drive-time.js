/* Drive-time accessibility analysis.
   Run:  node tools/drive-time.js      (then: node build.js)

   Method
   1. Demand points: every named residential place node in Kuwait from OpenStreetMap
      (place = city, town, suburb, quarter or village), fetched with the Overpass API.
   2. Each point is assigned to a governorate with the same boundary polygons the map uses.
   3. Driving time from every point to every hospital comes from the public OSRM server
      (table service, OpenStreetMap roads, free-flow speeds: no live traffic).
   4. For each point we keep the time to the nearest hospital of any kind and to the
      nearest public general hospital with a 24-hour emergency department.
   The result is written to src/data.json under "access".

   Limits: areas are not weighted by population (no area-level population data is open),
   times ignore traffic, and OSRM snaps each point to the nearest road. */
const fs = require("fs"), path = require("path");
const d3 = require(path.join(__dirname, "..", "src", "d3.min.js"));
const file = path.join(__dirname, "..", "src", "data.json");
const D = JSON.parse(fs.readFileSync(file, "utf8"));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const UA = {"User-Agent": "hospital-map-student-project/1.0"};

async function overpass(){
  const q = `[out:json][timeout:90];area["ISO3166-1"="KW"][admin_level=2]->.a;node(area.a)[place~"^(city|town|suburb|quarter|village)$"][name];out;`;
  const hosts = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"];
  for (let i = 0; i < 9; i++) {
    const h = hosts[i % hosts.length];
    try {
      const r = await fetch(h, {method: "POST", headers: {...UA, "Content-Type": "application/x-www-form-urlencoded"}, body: "data=" + encodeURIComponent(q)});
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      if (j.elements && j.elements.length) return j.elements;
      throw new Error("empty");
    } catch (e) { console.log("overpass try", i + 1, h.split("/")[2], String(e.message || e)); await sleep(4000); }
  }
  throw new Error("Overpass failed");
}
const feats = D.gov.features;
function govOf(lon, lat){
  const f = feats.find(x => d3.geoContains(x, [lon, lat]));
  if (f) return f.properties.name;
  // coastal points can fall just outside the simplified outline: take the nearest outline vertex within 3 km
  let best = null, bd = Infinity;
  for (const x of feats) for (const ring of d3.merge(x.geometry.type === "Polygon" ? [x.geometry.coordinates] : x.geometry.coordinates))
    for (const p of ring) { const d = d3.geoDistance(p, [lon, lat]) * 6371; if (d < bd) { bd = d; best = x.properties.name; } }
  return bd <= 3 ? best : null;
}
async function table(src, dst){
  const coords = src.concat(dst).map(p => p.lon.toFixed(5) + "," + p.lat.toFixed(5)).join(";");
  const u = `https://router.project-osrm.org/table/v1/driving/${coords}?annotations=duration&sources=${src.map((_, i) => i).join(";")}&destinations=${dst.map((_, i) => src.length + i).join(";")}`;
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(u, {headers: UA}); const j = await r.json();
      if (j.code !== "Ok") throw new Error(j.code + " " + (j.message || ""));
      return j.durations;
    } catch (e) { console.log("osrm retry", i + 1, String(e.message || e)); await sleep(3000); }
  }
  throw new Error("OSRM failed");
}
(async () => {
  const els = await overpass();
  let pts = els.map(e => ({name: e.tags["name:en"] || e.tags.name, ar: e.tags["name:ar"] || (/[؀-ۿ]/.test(e.tags.name) ? e.tags.name : undefined),
    kind: e.tags.place, lat: e.lat, lon: e.lon})).map(p => ({...p, gov: govOf(p.lon, p.lat)})).filter(p => p.gov);
  // drop duplicate names inside one governorate (keep the first)
  const seen = new Set(); pts = pts.filter(p => { const k = p.gov + "|" + p.name.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  // named on the map but not places where people live (desert, farms, border posts), removed at the project owner's request
  const NOT_RESIDENTIAL = ["Al Abraq", "Subiya", "Al Salmi", "Abdali", "Al Wafrah", "Al-Wafra", "Al Khiran", "Az Zawr"]; pts = pts.filter(p => !NOT_RESIDENTIAL.includes(p.name));
  console.log("places:", els.length, "-> used:", pts.length);
  const hs = D.hospitals.filter(h => !h.restricted);
  const isER = h => h.sector === "public" && h.kind === "general" && h.er;
  const B = 40;
  for (let i = 0; i < pts.length; i += B) {
    const src = pts.slice(i, i + B), dur = await table(src, hs);
    src.forEach((p, k) => {
      let a = null, e = null;
      dur[k].forEach((s, j) => { if (s == null) return; if (!a || s < a.s) a = {s, h: hs[j].name}; if (isER(hs[j]) && (!e || s < e.s)) e = {s, h: hs[j].name}; });
      if (a) { p.min = +(a.s / 60).toFixed(1); p.h = a.h; }
      if (e) { p.minER = +(e.s / 60).toFixed(1); p.hER = e.h; }
    });
    console.log("osrm", Math.min(i + B, pts.length), "/", pts.length); await sleep(1200);
  }
  pts = pts.filter(p => p.min != null && p.minER != null).map(p => ({name: p.name, ...(p.ar ? {ar: p.ar} : {}), gov: p.gov, lat: +p.lat.toFixed(5), lon: +p.lon.toFixed(5), min: p.min, h: p.h, minER: p.minER, hER: p.hER}));
  D.access = {date: new Date().toISOString().slice(0, 10), hospitals: hs.length, erHospitals: hs.filter(isER).length, areas: pts.sort((a, b) => a.gov.localeCompare(b.gov) || a.name.localeCompare(b.name))};
  fs.writeFileSync(file, JSON.stringify(D, null, 1));
  for (const g of Object.keys(D.pop)) { const a = pts.filter(p => p.gov === g); console.log(g.padEnd(18), String(a.length).padStart(3), "areas | median any", d3.median(a, p => p.min).toFixed(1), "| median ER", d3.median(a, p => p.minER).toFixed(1), "| max ER", d3.max(a, p => p.minER).toFixed(1)); }
})().catch(e => { console.error(e); process.exit(1); });
