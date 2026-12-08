import { readFileSync, writeFileSync } from 'fs';
const f = process.argv[2];
let h = readFileSync(f, 'utf8');
// 1. favicon（幂等）
if (!h.includes('rel="icon"')) h = h.replace(
  '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<link rel="icon" type="image/png" href="assets/ic_launcher.png">'
);
// 2. hero logo（幂等）
if (!h.includes('class="hero-logo"')) h = h.replace(
  '<div class="hero-kicker">',
  '<img class="hero-logo" src="assets/ic_launcher.png" alt="沁.英语" style="width:72px;height:72px;display:block;margin-bottom:20px;background:#fff;border-radius:0;object-fit:contain;">\n    <div class="hero-kicker">'
);
// 3. 删 chrome-r 整块（归藏 Page + sep + 日期，内部无嵌套 div，非贪婪安全）
h = h.replace(/<div class="chrome-r">[\s\S]*?<\/div>\n/, '');
// 4. 删 doc-chrome-meta 内 author/date/reading 三项（精确字符串，含缩进）
h = h.replace(
  '    <div class="cm-item"><span class="cm-key">author</span> <span class="cm-val">ArsenLuca</span></div><div class="cm-dot"></div><div class="cm-item"><span class="cm-key">date</span> <span class="cm-val">2026.12.08</span></div><div class="cm-dot"></div><div class="cm-item"><span class="cm-key">reading</span> <span class="cm-val">约 3 分钟</span></div>\n',
  ''
);
// 4b. 删空的 doc-chrome-meta 壳
h = h.replace(/<div class="doc-chrome-meta">\s*<\/div>\n?/, '');
// 5. 删 hero-kicker 日期
h = h.replace(/<div class="hero-kicker">PROJECT — [^<]*<\/div>/, '<div class="hero-kicker">PROJECT</div>');
// 6. 删 footer
h = h.replace(/<footer>[\s\S]*?<\/footer>\n?/, '');
// 7. 下载链接所在元素被脚本设为 contenteditable，点击被当成定位光标；恢复链接
h = h.replace(/<a (?!contenteditable=)/g, '<a contenteditable="false" ');
writeFileSync(f, h);
console.log('favicon:', h.includes('rel="icon"'));
console.log('logo:', h.includes('class="hero-logo"'));
console.log('guizang-gone:', !h.includes('归藏 Page'));
console.log('reading-gone:', !h.includes('约 3 分钟'));
console.log('cm-key-gone:', !h.includes('cm-key">'));
console.log('footer-gone:', !h.includes('<footer>'));
console.log('date-gone:', !h.includes('2026.12.08'));
console.log('links-fixed:', (h.match(/<a contenteditable="false"/g) || []).length);
