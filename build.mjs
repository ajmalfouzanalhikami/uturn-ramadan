/* Uturn Ramadan tracker: one static page, no dependencies, works with JS off. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'config.json'), 'utf8'));
const DIST = path.join(ROOT, 'dist');
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const taskRows = cfg.tasks.map((t) => `
      <li class="task"><label><input type="checkbox" data-task="${esc(t.key)}"><span class="tick" aria-hidden="true"></span><span class="t-label">${esc(t.label)}</span></label></li>`).join('');

const countdown = cfg.startDate ? `
    <section class="count" aria-labelledby="count-h">
      <h2 id="count-h">റമദാൻ വരെ</h2>
      <p class="count-nums" data-countdown><span class="pair"><span data-d>--</span><small>ദിവസം</small></span><span class="pair"><span data-h>--</span><small>മണിക്കൂർ</small></span><span class="pair"><span data-m>--</span><small>മിനിറ്റ്</small></span><span class="pair"><span data-s>--</span><small>സെക്കൻഡ്</small></span></p>
    </section>` : '';

const html = `<!doctype html>
<html lang="ml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(cfg.name)} | ${esc(cfg.brand)}</title>
<meta name="description" content="റമദാനിലെ ദിവസേനയുള്ള ചെക്ക്-ഇൻ, പോയിന്റ്, സ്ട്രീക്ക്. ഒരു ഉപകരണത്തിൽ തന്നെ സൂക്ഷിക്കുന്നു.">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body>
<a class="skip" href="#main">ഉള്ളടക്കത്തിലേക്ക്</a>
<header class="head"><div class="wrap">
  <span class="brand">${esc(cfg.brand)}</span>
  <button class="theme" type="button" data-theme aria-label="നിറം മാറ്റുക">◐</button>
</div></header>
<main id="main" class="wrap">
  <h1>${esc(cfg.name)}</h1>
  <p class="lede">ഓരോ ദിവസവും ചെക്ക്-ഇൻ ചെയ്യൂ, പോയിന്റ് നേടൂ, സ്ട്രീക്ക് നിലനിർത്തൂ.</p>
  <p class="note" data-noscript>ഈ ഉപകരണത്തിൽ മാത്രമാണ് വിവരങ്ങൾ സൂക്ഷിക്കുന്നത്. ഒരു സേവനത്തിലേക്കും ഇത് അയക്കുന്നില്ല.</p>
${countdown}
  <section class="stats" aria-label="ഇന്നത്തെ നില">
    <p><strong data-points>0</strong><span>പോയിന്റ്</span></p>
    <p><strong data-streak>0</strong><span>സ്ട്രീക്ക്</span></p>
    <p><strong data-days>0</strong><span>ചെക്ക്-ഇൻ ദിവസങ്ങൾ</span></p>
  </section>
  <section aria-labelledby="today-h">
    <h2 id="today-h">ഇന്നത്തെ ചെക്ക്-ഇൻ</h2>
    <ul class="tasks">${taskRows}
    </ul>
    <p class="status" role="status" data-status></p>
  </section>
  <section aria-labelledby="how-h">
    <h2 id="how-h">എങ്ങനെ പ്രവർത്തിക്കുന്നു</h2>
    <p>ഓരോ ചെയ്ത കാര്യത്തിനും ${esc(String(cfg.pointsPerTask))} പോയിന്റ്. തുടർച്ചയായ ദിവസങ്ങൾക്ക് ഓരോ ദിവസവും ${esc(String(cfg.streakBonus))} പോയിന്റ് കൂടി.</p>
    <noscript><p>ചെക്ക്-ഇൻ ഉപയോഗിക്കാൻ ബ്രൗസറിൽ JavaScript വേണം. വായിക്കാൻ അത് ആവശ്യമില്ല.</p></noscript>
  </section>
</main>
<footer class="foot"><div class="wrap"><p>${esc(cfg.brand)} · ${esc(cfg.name)}</p></div></footer>
<script src="/assets/app.js" defer></script>
</body>
</html>`;

for (const f of ['style.css', 'app.js']) fs.copyFileSync(path.join(ROOT, 'assets', f), path.join(DIST, 'assets', f));
const out = html.replace('</body>', `<script>window.__UTURN_POINTS=${cfg.pointsPerTask};window.__UTURN_STREAK=${cfg.streakBonus};window.__UTURN_START=${JSON.stringify(cfg.startDate || '')};</script>\n</body>`);
fs.writeFileSync(path.join(DIST, 'index.html'), out);
fs.writeFileSync(path.join(DIST, 'robots.txt'), 'User-agent: *\nAllow: /\n');
fs.writeFileSync(path.join(DIST, '_headers'), '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n');
console.log('built index.html', html.length, 'bytes');
