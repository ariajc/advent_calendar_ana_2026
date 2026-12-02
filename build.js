// Generates index.html and days/day-NN.html from songs.json + src templates.
// Usage: node build.js   (no dependencies)
const fs = require('fs');
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const css = fs.readFileSync('src/shared.css','utf8');
const songs = JSON.parse(fs.readFileSync('songs.json','utf8')).sort((a,b)=>a.day-b.day);
const ready = JSON.stringify(songs.map(s=>s.day));
const pad = n => String(n).padStart(2,'0');
fs.rmSync('days',{recursive:true,force:true}); fs.mkdirSync('days');
let page = fs.readFileSync('src/index.template.html','utf8');
fs.writeFileSync('index.html', page.replace('/*SHARED*/',css).replace('/*READY*/[]',ready));
const tpl = fs.readFileSync('src/day.template.html','utf8');
for (const s of songs) {
  const has = n => songs.some(x=>x.day===n);
  const prev = has(s.day-1) ? `<a href="day-${pad(s.day-1)}.html">← Día ${s.day-1}</a>` : '<span></span>';
  const next = has(s.day+1) ? `<a href="day-${pad(s.day+1)}.html">Día ${s.day+1} →</a>` : '<span></span>';
  const out = tpl.replace('/*SHARED*/',css).replace('/*READY*/[]',ready)
    .replaceAll('{{DAY}}',s.day).replaceAll('{{TITLE}}',esc(s.title)).replaceAll('{{ARTIST}}',esc(s.artist))
    .replaceAll('{{ID}}',s.spotifyId).replaceAll('{{QUOTE}}',esc(s.quote)).replace('{{PREV}}',prev).replace('{{NEXT}}',next);
  fs.writeFileSync(`days/day-${pad(s.day)}.html`, out);
}
console.log(`Built index + ${songs.length} day pages`);
