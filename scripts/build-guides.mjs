import fs from 'node:fs';
// words of the guides, for the search box
const strip = (s) => s.replace(/^(import|export) .*$/gm, '').replace(/<[^>]+>/g, ' ').replace(/[*_`#>|]/g, ' ').replace(/\s+/g, ' ').trim();
const guides = Object.fromEntries(fs.readdirSync('src/guides').filter((f) => f.endsWith('.mdx')).map((f) => { const t = fs.readFileSync('src/guides/' + f, 'utf8'); return [f.slice(0, -4), { heads: [...t.matchAll(/^## (.+)$/gm)].map((m) => m[1].replace(/[*`]/g, '')), text: strip(t).slice(0, 1400) }]; }));
fs.writeFileSync('src/data/guides.json', JSON.stringify(guides)); 