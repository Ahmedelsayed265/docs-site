// Reads the theme's own schema files and writes src/data/*.json, so the docs always describe the theme that ships.
import fs from 'node:fs'; import path from 'node:path';
import copy, { GOALS } from '../src/content/sections.js';
// On the host only this folder exists, so the saved src/data files are used as they are.
if (!fs.existsSync('../theme/layout.schema.json')) { console.log('theme not here: using the saved data'); process.exit(0); }
const T = path.resolve('../theme'), read = (f) => JSON.parse(fs.readFileSync(path.join(T, f), 'utf8'));
const pic = (n) => fs.existsSync(`public/shots/${n}.webp`);
const size = (n) => { const b = fs.readFileSync(`public/shots/${n}.webp`); const k = b.toString('latin1', 12, 16); if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; } return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]; };
const shot = (n) => (pic(n) ? { src: `shots/${n}.webp`, w: size(n)[0], h: size(n)[1] } : null);
const opt = (s) => { const o = { id: s.id, type: s.type, label: s.label?.ar || s.id, en: s.label?.en || '' }; if (s.info?.ar) o.info = s.info.ar; if (s.default !== undefined && s.default !== '') o.def = typeof s.default === 'object' ? (s.default.ar ?? undefined) : s.default; if (s.options) o.options = s.options.map((x) => [x.value, x.label?.ar || x.value]); for (const k of ['min', 'max', 'step', 'unit', 'max_items']) if (s[k] !== undefined) o[k] = s[k]?.ar ?? s[k]; if (s.settings) o.settings = s.settings.map(opt); return o; };
const COMMON = ['bg', 'fg', 'btn_bg', 'btn_fg', 'heading_size', 'text_size', 'corners', 'content_width', 'no_motion', 'space_top', 'space_bottom', 'visibility'];
const files = fs.readdirSync(path.join(T, 'sections')).filter((f) => f.endsWith('.schema.json')).map((f) => f.replace('.schema.json', ''));
let common = null; const sections = files.map((id) => {
  const d = read(`sections/${id}.schema.json`), c = copy[id]; if (!c) throw new Error('no text written for section: ' + id);
  const all = d.settings.map(opt); if (!common && COMMON.every((k) => all.some((s) => s.id === k))) common = COMMON.map((k) => all.find((s) => s.id === k));
  return { id, name: d.name.ar, en: d.name.en, ...c, shot: shot(id + '-d'), shotM: shot(id + '-m'), sample: all.some((s) => s.id === 'sample'), settings: all.filter((s) => !COMMON.includes(s.id)), shared: all.filter((s) => COMMON.includes(s.id)).map((s) => s.id) };
});
for (const id of Object.keys(copy)) { if (!files.includes(id)) throw new Error('text for a section that is not in the theme: ' + id); for (const n of copy[id].near || []) if (!files.includes(n)) throw new Error(`${id} points to unknown section ${n}`); }
const order = Object.keys(GOALS), rank = Object.keys(copy); sections.sort((a, b) => order.indexOf(a.goal) - order.indexOf(b.goal) || rank.indexOf(a.id) - rank.indexOf(b.id));
const groups = ['layout', 'header', 'footer'].flatMap((f) => read(`${f}.schema.json`).groups.map((g) => ({ id: g.id, area: f, name: g.name.ar, en: g.name.en, settings: g.settings.map(opt) })));
const css = fs.readFileSync(path.join(T, 'assets/rewaq.css'), 'utf8'), vars = (re) => { const m = css.match(re); return m ? Object.fromEntries([...m[1].matchAll(/--r-([a-z-]+):\s*(#[0-9A-Fa-f]{3,8})/g)].map((x) => [x[1], x[2]])) : null; };
const pal = groups.find((g) => g.id === 'colors').settings.find((s) => s.id === 'palette').options.map(([v, name]) => ({ v, name, light: vars(v === 'preset' ? /\n:root \{([^}]*)\}/ : new RegExp(`\\n\\[data-palette="${v}"\\] \\{([^}]*)\\}`)), dark: vars(v === 'preset' ? /\nhtml\[data-theme="dark"\] \{([^}]*)\}/ : new RegExp(`html\\[data-theme="dark"\\]\\[data-palette="${v}"\\] \\{([^}]*)\\}`)), shot: shot('palette-' + v) }));
const count = (l) => l.reduce((n, s) => n + 1 + (s.settings ? count(s.settings) : 0), 0);
const stats = { sections: sections.length, settings: groups.reduce((n, g) => n + count(g.settings), 0) + sections.reduce((n, s) => n + count(s.settings) + s.shared.length, 0) };
const design = (g, id, n) => groups.find((x) => x.id === g).settings.find((s) => s.id === id).options.map(([v, name]) => ({ v, name, shot: shot(`${n}-${v}`) }));
fs.mkdirSync('src/data', { recursive: true }); const out = (n, d) => fs.writeFileSync(`src/data/${n}.json`, JSON.stringify(d));
out('index', { stats, goals: GOALS, sections: sections.map(({ id, name, en, goal, what, shot, sample }) => ({ id, name, en, goal, what, shot, sample })), groups: groups.map(({ id, area, name, en, settings }) => ({ id, area, name, en, n: settings.length })) });
out('sections', { common, list: sections }); out('groups', groups);
out('design', { palettes: pal, headers: design('header', 'layout', 'header'), footers: design('footer', 'layout', 'footer'), cards: design('cards', 'style', 'card'), pages: Object.fromEntries(fs.readdirSync('public/shots').filter((f) => f.startsWith('page-')).map((f) => [f.slice(5, -5), shot(f.slice(0, -5))])) });
console.log(`${sections.length} sections, ${stats.settings} settings, without a picture: ${sections.filter((s) => !s.shot).map((s) => s.id).join(', ') || 'none'}; without a phone picture: ${sections.filter((s) => !s.shotM).length}; palettes without colours: ${pal.filter((p) => !p.light).map((p) => p.v)}`);
