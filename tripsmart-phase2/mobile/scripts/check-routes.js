// Checks that every route in src/screens.ts resolves to a file under app/. Run: node scripts/check-routes.js
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'screens.ts'), 'utf8');
const routes = [...src.matchAll(/n: (\d+), title: '([^']+)', route: '([^']+)'/g)].map((m) => ({ n: +m[1], title: m[2], route: m[3] }));
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? files(path.join(dir, d.name)) : [path.join(dir, d.name)]));
}
const appDir = path.join(__dirname, '..', 'app');
const patterns = files(appDir)
  .map((f) => path.relative(appDir, f).replace(/\.tsx$/, ''))
  .filter((f) => !f.endsWith('_layout'))
  .map((f) => f.split('/').filter((seg) => !/^\(.*\)$/.test(seg)).join('/').replace(/\/?index$/, ''))
  .map((p) => '/' + p);
const toRegex = (p) => new RegExp('^' + p.replace(/\[[^\]]+\]/g, '[^/]+') + '$');
let bad = 0;
const nums = new Set();
for (const r of routes) {
  nums.add(r.n);
  const ok = patterns.some((p) => toRegex(p === '/' ? '/' : p).test(r.route));
  if (!ok) { bad++; console.log('NO FILE for', r.n, r.title, r.route); }
}
console.log(`${routes.length} screens in registry, ${nums.size} unique numbers, ${bad} missing route files`);
process.exit(bad || routes.length !== 30 || nums.size !== 30 ? 1 : 0);
