// Builds the Apple style variant into ./apple/ from the already built dark site.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'apple');
const BASE = 'https://silverfoxproductionatl-rgb.github.io/chisako-mikami-sample/';
fs.rmSync(OUT, { recursive: true, force: true });
const skip = new Set(['apple', 'src', 'tools', '.git', 'README.md', 'robots.txt', '404.html', '.nojekyll']);
function copy(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const n of fs.readdirSync(from)) {
    if (from === ROOT && skip.has(n)) continue;
    const a = path.join(from, n), b = path.join(to, n);
    if (fs.statSync(a).isDirectory()) copy(a, b); else fs.copyFileSync(a, b);
  }
}
copy(ROOT, OUT);
fs.copyFileSync(path.join(ROOT, 'assets', 'apple.css'), path.join(OUT, 'assets', 'apple.css'));
const v = require('crypto').createHash('md5').update(fs.readFileSync(path.join(ROOT, 'assets', 'apple.css'))).digest('hex').slice(0, 8);
(function walk(d) {
  for (const n of fs.readdirSync(d)) {
    const f = path.join(d, n);
    if (fs.statSync(f).isDirectory()) { walk(f); continue; }
    if (!f.endsWith('.html')) continue;
    let h = fs.readFileSync(f, 'utf8');
    h = h.split(BASE).join(BASE + 'apple/');
    h = h.replace(/(<link rel="stylesheet" href="([^"]*)assets\/style\.css\?v=[^"]*">)/, `$1<link rel="stylesheet" href="$2assets/apple.css?v=${v}">`);
    h = h.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '').replace(/<link rel="preconnect"[^>]*fonts\.googleapis\.com[^>]*>/, '');
    h = h.replace(/<meta name="theme-color"[^>]*>/, '<meta name="theme-color" content="#fbfbfd">');
    fs.writeFileSync(f, h);
  }
})(OUT);
fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log('apple built', v);
