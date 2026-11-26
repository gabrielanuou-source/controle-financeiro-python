#!/usr/bin/env node
// Gera artes PNG no padrão visual da Precision (cinza + branco, minimalista).
//
// Uma arte:
//   node gerar_arte.js --titulo "Perdeu um *dente*?" --texto "..." --tag "Implantes" \
//        [--estilo escuro|claro] [--formato feed|quadrado|story] --saida arte.png
//
// Vários posts / carrosséis de uma vez (recomendado):
//   node gerar_arte.js --lote posts.json --pasta ./saida
//
// Formato do posts.json:
// { "posts": [ { "id": "01-implante", "estilo": "escuro", "formato": "feed",
//     "slides": [ {"tipo":"capa","tag":"Implantes","titulo":"Perdeu um *dente*?","texto":"..."},
//                 {"tipo":"conteudo","num":"01","titulo":"...","texto":"..."},
//                 {"tipo":"frase","titulo":"..."},
//                 {"tipo":"cta","titulo":"Agende sua *avaliação*"} ] } ] }
// Use *palavra* no título para destacar em itálico.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.join(__dirname, '..');
const marca = JSON.parse(fs.readFileSync(path.join(RAIZ, 'assets', 'marca.json'), 'utf8'));
const TAM = { feed: [1080, 1350], quadrado: [1080, 1080], story: [1080, 1920] };

function args() {
  const a = process.argv.slice(2), o = {};
  for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[i + 1], i++;
  return o;
}
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const realce = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const logo64 = {};
function logo(nome) {
  if (!nome) return '';
  if (!logo64[nome]) {
    const p = path.join(RAIZ, 'assets', nome);
    logo64[nome] = fs.existsSync(p) ? 'data:image/png;base64,' + fs.readFileSync(p).toString('base64') : '';
  }
  return logo64[nome];
}

// Curva inspirada no "sorriso" do logo, usada como elemento decorativo discreto.
const curva = cor => `<svg class="curva" viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 60 C 260 250, 700 260, 1000 0 C 720 300, 280 300, 0 60 Z" fill="${cor}"/></svg>`;

function html(slide, { estilo, formato, idx, total }) {
  const [w, h] = TAM[formato] || TAM.feed;
  const escuro = estilo !== 'claro';
  const fundo = escuro ? `radial-gradient(120% 90% at 20% 10%, ${marca.cor_principal} 0%, ${marca.cor_principal_escura} 100%)` : marca.cor_clara;
  const txt = escuro ? marca.cor_texto_claro : marca.cor_texto_escuro;
  const sub = escuro ? 'rgba(255,255,255,.72)' : 'rgba(58,59,61,.7)';
  const linha = escuro ? 'rgba(255,255,255,.55)' : marca.cor_principal;
  const lg = logo(escuro ? marca.logo_branco : marca.logo_escuro);
  const story = h === 1920, pad = story ? '230px 96px' : '96px';
  const t = slide.titulo || '';
  const tam = slide.tipo === 'frase' ? (t.length > 70 ? 72 : 88) : (t.length > 55 ? 76 : t.length > 30 ? 92 : 112);
  const contador = total > 1 ? `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}` : '';

  let meio;
  if (slide.tipo === 'cta') {
    meio = `<div class="meio centro">
      ${lg ? `<img class="logo-grande" src="${lg}">` : `<h2>${esc(marca.nome)}</h2>`}
      <div class="fio"></div>
      <h1 style="font-size:84px">${realce(slide.titulo || 'Agende sua *avaliação*')}</h1>
      <p class="contato">WhatsApp ${esc(marca.whatsapp)}</p>
      <p class="mini">${esc(marca.endereco)}</p>
      ${marca.instagram ? `<p class="mini">${esc(marca.instagram)}</p>` : ''}</div>`;
  } else {
    meio = `<div class="meio">
      ${slide.num ? `<span class="num">${esc(slide.num)}</span>` : ''}
      ${slide.tag ? `<span class="tag">${esc(slide.tag)}</span>` : ''}
      <h1 style="font-size:${tam}px">${realce(t)}</h1>
      ${slide.texto ? `<div class="fio"></div><p>${realce(slide.texto)}</p>` : ''}</div>`;
  }
  const topo = slide.tipo === 'cta' ? '<div class="topo"></div>' :
    `<div class="topo">${lg ? `<img class="logo" src="${lg}">` : `<span>${esc(marca.nome)}</span>`}</div>`;

  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(marca.fonte_titulo)}:ital,wght@0,300;0,400;1,300;1,400&family=${encodeURIComponent(marca.fonte_texto)}:wght@300;400&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;background:${fundo};color:${txt};font-family:'${marca.fonte_texto}',sans-serif;font-weight:300;
 display:flex;flex-direction:column;padding:${pad};position:relative;overflow:hidden}
.curva{position:absolute;left:-10%;bottom:${story ? 120 : 40}px;width:120%;height:${Math.round(w * .32)}px;opacity:${escuro ? .07 : .06}}
.topo{height:70px;display:flex;align-items:center}
.logo{height:62px}
.meio{flex:1;display:flex;flex-direction:column;justify-content:center;position:relative}
.meio.centro{align-items:center;text-align:center}
.tag,.num{font-size:24px;letter-spacing:9px;text-transform:uppercase;color:${sub};margin-bottom:44px}
.num{font-family:'${marca.fonte_titulo}',serif;font-size:72px;letter-spacing:0;font-weight:300;margin-bottom:28px;opacity:.8}
h1{font-family:'${marca.fonte_titulo}',serif;font-weight:300;line-height:1.04;letter-spacing:-.5px}
h1 em{font-style:italic;font-weight:300}
h2{font-family:'${marca.fonte_titulo}',serif;font-weight:300;font-size:60px}
.fio{width:90px;height:2px;background:${linha};margin:52px 0 46px}
.centro .fio{margin:56px auto 52px}
p{font-size:34px;line-height:1.5;color:${sub};max-width:820px}
.logo-grande{width:560px}
.contato{margin-top:56px;font-size:32px;letter-spacing:3px;color:${txt}}
.mini{margin-top:18px;font-size:23px;letter-spacing:1px}
.rodape{display:flex;justify-content:space-between;font-size:20px;letter-spacing:6px;text-transform:uppercase;color:${sub}}
</style></head><body>
${curva(txt)}
${topo}
${meio}
<div class="rodape"><span>${esc(marca.rt_cro || marca.cidade)}</span><span>${contador}</span></div>
</body></html>`;
}

async function renderizar(browser, slide, opts, saida) {
  const [w, h] = TAM[opts.formato] || TAM.feed;
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(html(slide, opts), { waitUntil: 'networkidle', timeout: 20000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  const estoura = await page.evaluate(() => document.body.scrollHeight > window.innerHeight + 2);
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  await page.screenshot({ path: saida });
  await page.close();
  console.log((estoura ? '⚠ TEXTO ESTOUROU — encurte: ' : '✓ ') + saida);
}

(async () => {
  const o = args();
  const browser = await chromium.launch();
  if (o.lote) {
    const spec = JSON.parse(fs.readFileSync(o.lote, 'utf8'));
    const pasta = path.resolve(o.pasta || 'artes');
    for (const post of spec.posts) {
      const opts = { estilo: post.estilo || 'escuro', formato: post.formato || 'feed', total: post.slides.length };
      for (let i = 0; i < post.slides.length; i++) {
        const nome = post.slides.length > 1 ? `${post.id}/slide-${i + 1}.png` : `${post.id}.png`;
        await renderizar(browser, post.slides[i], { ...opts, idx: i }, path.join(pasta, nome));
      }
    }
  } else {
    if (!o.titulo) { console.error('Use --titulo "..." ou --lote posts.json'); process.exit(1); }
    await renderizar(browser, { tipo: o.tipo || 'capa', tag: o.tag, titulo: o.titulo, texto: o.texto },
      { estilo: o.estilo || 'escuro', formato: o.formato || 'feed', idx: 0, total: 1 }, path.resolve(o.saida || 'arte.png'));
  }
  await browser.close();
})();
