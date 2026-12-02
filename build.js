/* Builds index.html from the files in src/.
   Run:  node build.js
   Edit src/data.json to add or fix hospitals, src/app.js for behaviour, src/app.css for looks. */
const fs = require("fs"), path = require("path");
const rd = f => fs.readFileSync(path.join(__dirname, "src", f), "utf8");
const data = JSON.parse(rd("data.json"));
// src/config.json: {"tomtomKey": "..."} turns on live-traffic routes (TomTom). Empty = OSRM without traffic.
const cfg = JSON.parse(rd("config.json"));
// src/staff.json: departments and doctors copied from hospital websites (optional)
if (fs.existsSync(path.join(__dirname, "src", "staff.json"))) {
  data.staff = JSON.parse(rd("staff.json"));
  for (const n of Object.keys(data.staff)) if (!data.hospitals.concat(data.clinics).some(h => h.name === n)) throw new Error("staff.json: unknown facility " + n);
}

// 10-digit Open Location Code (plus code), for hospitals added without one
function olc(lat, lon){
  const A = "23456789CFGHJMPQRVWX"; let a = lat + 90, b = lon + 180, r = 20, o = "";
  for (let i = 0; i < 5; i++) { const x = Math.floor(a / r), y = Math.floor(b / r); o += A[x] + A[y]; a -= x * r; b -= y * r; r /= 20; if (i === 3) o += "+"; }
  return o;
}
const GOVS = Object.keys(data.pop);
for (const h of data.hospitals.concat(data.clinics)) {
  if (typeof h.lat !== "number" || typeof h.lon !== "number") throw new Error("Missing coordinates: " + h.name);
  if (!GOVS.includes(h.gov)) throw new Error("Unknown governorate for " + h.name + ": " + h.gov);
  if (!h.plus) h.plus = olc(h.lat, h.lon);
}
const names = data.hospitals.map(h => h.name);
const dup = names.find((n, i) => names.indexOf(n) !== i);
if (dup) throw new Error("Duplicate hospital name: " + dup);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Kuwait Hospital Finder · IE300 G13</title>
<meta name="description" content="Find a suitable hospital or clinic near you in Kuwait, and see which governorates are best and least served by hospitals.">
<meta name="theme-color" content="#c62828">
<meta property="og:title" content="Kuwait Hospital Finder">
<meta property="og:description" content="Find a hospital or clinic near you in Kuwait. IE300 Group 13 accessibility analysis.">
<meta property="og:type" content="website">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icon-180.png">
<style>
${rd("app.css")}</style>
<script>
/* set theme and language before first paint */
(function(){ var d = document.documentElement, t = null, l = null;
  try { t = localStorage.getItem("khf-theme"); l = localStorage.getItem("khf-lang"); } catch(e){}
  if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  if (!l) l = (navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  d.dataset.theme = t; d.lang = l; d.dir = l === "ar" ? "rtl" : "ltr"; })();
</script>
</head>
<body>
${rd("body.html")}
<script>${rd("d3.min.js")}</script>
<script>
const CFG = ${JSON.stringify({tomtomKey: cfg.tomtomKey || ""})};
const D = ${JSON.stringify(data).replace(/<\/script/gi, "<\\/script")};
${rd("app.js")}</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, "index.html"), html);
console.log("index.html built:", (html.length / 1024).toFixed(0) + " KB,", data.hospitals.length, "hospitals,", data.clinics.length, "clinics & centres");
