#!/usr/bin/env node
// Gera uma arte PNG no padrão visual da Precision a partir de texto.
// Uso: node gerar_arte.js --titulo "..." [--texto "..."] [--tag "..."] [--formato feed|quadrado|story] [--saida arquivo.png]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

function args() {
  const a = process.argv.slice(2), o = {};
  for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[i + 1], i++;
  return o;
}
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const opt = args();
if (!opt.titulo) { console.error('Informe pelo menos --titulo "..."'); process.exit(1); }
const marca = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', 'marca.json'), 'utf8'));
const tamanhos = { feed: [1080, 1350], quadrado: [1080, 1080], story: [1080, 1920] };
const [w, h] = tamanhos[opt.formato || 'feed'] || tamanhos.feed;
const saida = path.resolve(opt.saida || 'post.png');
const story = h === 1920;

let logo = '';
if (marca.logo) {
  const p = path.join(__dirname, '..', 'assets', marca.logo);
  if (fs.existsSync(p)) logo = `<img class="logo" src="data:image/png;base64,${fs.readFileSync(p).toString('base64')}">`;
}
const tamTitulo = opt.titulo.length > 60 ? 64 : opt.titulo.length > 35 ? 78 : 92;

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(marca.fonte)}:wght@400;600;800&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;font-family:'${marca.fonte}',Arial,sans-serif;background:${marca.cor_principal};color:${marca.cor_texto};
 display:flex;flex-direction:column;padding:${story ? '250px 90px' : '90px'};position:relative;overflow:hidden}
body:before{content:"";position:absolute;right:-220px;top:-220px;width:620px;height:620px;border-radius:50%;border:70px solid ${marca.cor_destaque};opacity:.18}
.topo{display:flex;justify-content:space-between;align-items:center;font-size:30px;font-weight:600;opacity:.9}
.logo{height:80px}
.meio{flex:1;display:flex;flex-direction:column;justify-content:center;gap:40px}
.tag{align-self:flex-start;background:${marca.cor_destaque};color:${marca.cor_principal};font-weight:800;font-size:30px;padding:12px 28px;border-radius:40px;text-transform:uppercase;letter-spacing:2px}
h1{font-size:${tamTitulo}px;line-height:1.08;font-weight:800}
.barra{width:120px;height:10px;background:${marca.cor_destaque};border-radius:5px}
p{font-size:42px;line-height:1.35;font-weight:400;opacity:.95}
.rodape{font-size:22px;opacity:.75;border-top:2px solid rgba(255,255,255,.25);padding-top:24px;display:flex;justify-content:space-between;gap:20px}
</style></head><body>
<div class="topo"><span>${esc(marca.nome)}</span>${logo}</div>
<div class="meio">
 ${opt.tag ? `<span class="tag">${esc(opt.tag)}</span>` : ''}
 <h1>${esc(opt.titulo)}</h1><div class="barra"></div>
 ${opt.texto ? `<p>${esc(opt.texto)}</p>` : ''}
</div>
<div class="rodape"><span>${esc(marca.rodape)}</span><span>${esc(marca.instagram)}</span></div>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(html, { waitUntil: 'networkidle', timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(300);
  const transborda = await page.evaluate(() => document.body.scrollHeight > window.innerHeight);
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  await page.screenshot({ path: saida });
  await browser.close();
  console.log('Arte salva em ' + saida + (transborda ? '\nATENÇÃO: o texto passou do tamanho da arte — encurte o título ou o texto.' : ''));
})();
