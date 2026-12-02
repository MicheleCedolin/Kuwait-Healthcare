/* Builds src/staff.json from the scraped files (one JSON array per file).
   Run:  node tools/merge-staff.js <file1.json> <file2.json> ...   then: node build.js
   Each input item: {name, deptUrl, docUrl, departments[], doctors[{n,s,t,branch}], complete, problems}
   Only facts are kept (name, specialty, short title). Names are cleaned and duplicates removed. */
const fs = require("fs"), path = require("path");
const D = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "src", "data.json"), "utf8"));
// scraped name -> name(s) used in data.json
const MAP = {
  "Al Salam International Hospital": ["Al Salam Al Assima Hospital", "Al Salam Al Ahmadi Hospital"],
  "Al Salam International Hospital (Al Salam Al Assima, Bneid Al-Gar, and its Al Salam Al Ahmadi branch)": ["Al Salam Al Assima Hospital", "Al Salam Al Ahmadi Hospital"],
  "DHAMAN Hospital": ["DHAMAN Hospital (Ahmadi)", "DHAMAN Hospital (Al Jahra)"],
  "Kuwait Cancer Control Center (KCCC)": ["Husain Makki Al Juma Center for Specialized Surgery (KCCC)"]
};
const BR = {"Al Salam Al Assima Hospital": "assima", "Al Salam Al Ahmadi Hospital": "ahmadi", "DHAMAN Hospital (Ahmadi)": "ahmadi", "DHAMAN Hospital (Al Jahra)": "jahra"};
const clean = s => String(s || "").replace(/\s+/g, " ").trim();
const cleanName = s => clean(s).replace(/^((dr|prof|professor|mr|mrs|ms)\.?\s+)+/i, "").replace(/\s*[,(-]\s*(md|mbbs|frcs|phd|mrcp)\b.*$/i, "");
const title = s => { s = clean(s); return s && s === s.toUpperCase() && s.length > 4 ? s.toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase()).replace(/\b(Ent|Icu|Ivf|Gi)\b/g, x => x.toUpperCase()) : s; };
const uniq = (a, key) => { const seen = new Set(); return a.filter(x => { const k = key(x).toLowerCase(); if (!k || seen.has(k)) return false; seen.add(k); return true; }); };
const out = {}, date = new Date().toISOString().slice(0, 10);
for (const file of process.argv.slice(2)) {
  for (const it of JSON.parse(fs.readFileSync(file, "utf8"))) {
    const targets = MAP[it.name] || (D.hospitals.concat(D.clinics).some(h => h.name === it.name) ? [it.name] : null);
    if (!targets) { console.log("SKIP (no match in data.json):", it.name); continue; }
    for (const name of targets) {
      const br = BR[name], okBranch = x => !x.branch || !br || String(x.branch).toLowerCase().includes(br);
      const depts = uniq((it.departments || []).map(d => typeof d === "string" ? {d} : {d: d.n || d.name || d.d, branch: d.branch}).filter(okBranch).map(x => title(x.d)).filter(d => d.length > 2 && d.length < 70), x => x).sort((a, b) => a.localeCompare(b));
      const docs = uniq((it.doctors || []).filter(okBranch).map(x => ({n: (n => n === n.toUpperCase() ? n.toLowerCase().replace(/(^|[\s-])[a-z]/g, c => c.toUpperCase()) : n)(cleanName(x.n)), s: title(x.s), ...(x.t && clean(x.t).length < 50 ? {t: clean(x.t)} : {})})).filter(x => x.n.length > 3 && x.n.length < 70), x => x.n).sort((a, b) => a.n.localeCompare(b.n));
      if (!depts.length && !docs.length) { console.log("EMPTY:", name, "|", it.problems || ""); continue; }
      out[name] = {date, ...(it.deptUrl ? {deptUrl: it.deptUrl} : {}), ...(it.docUrl ? {docUrl: it.docUrl} : {}), ...(it.complete === false ? {partial: true} : {}), depts, docs};
      console.log(name.padEnd(62), String(depts.length).padStart(3), "departments", String(docs.length).padStart(4), "doctors", it.complete === false ? "(partial)" : "");
    }
  }
}
fs.writeFileSync(path.join(__dirname, "..", "src", "staff.json"), JSON.stringify(out, null, 1));
console.log("staff.json written:", Object.keys(out).length, "facilities");
