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

function imagem64(arq, base) {
  if (!arq) return '';
  const p = path.isAbsolute(arq) ? arq : path.join(base || process.cwd(), arq);
  if (!fs.existsSync(p)) { console.error('Imagem não encontrada: ' + p); return ''; }
  const ext = path.extname(p).slice(1).toLowerCase().replace('jpg', 'jpeg');
  return `data:image/${ext};base64,` + fs.readFileSync(p).toString('base64');
}
// Ícones de linha fina (stroke = cor do texto).
const ICONES = {
  dente: '<path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 8 .4 3 1 5.5 2.3 5.5 1.6 0 1.4-5 4.7-5s3.1 5 4.7 5c1.3 0 1.9-2.5 2.3-5.5.5-3.5 2-5 2-8C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>',
  sorriso: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.4 2.3 4 2.3s3-.8 4-2.3M9 9.5h.01M15 9.5h.01"/>',
  escudo: '<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  osso: '<path d="M6 8a2.5 2.5 0 1 1 3-3l6 6a2.5 2.5 0 1 1 3 3 2.5 2.5 0 1 1-3 3l-6-6a2.5 2.5 0 1 1-3-3z"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>'
};
const icone = (n, tam = 34) => `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ICONES[n] || ICONES.check}</svg>`;

// Curva inspirada no "sorriso" do logo, usada como elemento decorativo discreto.
const curva = cor => `<svg class="curva" viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 60 C 260 250, 700 260, 1000 0 C 720 300, 280 300, 0 60 Z" fill="${cor}"/></svg>`;

function html(slide, { estilo, formato, idx, total, base }) {
  const [w, h] = TAM[formato] || TAM.feed;
  const escuro = estilo !== 'claro';
  const fundo = escuro ? `radial-gradient(120% 90% at 20% 10%, ${marca.cor_principal} 0%, ${marca.cor_principal_escura} 100%)` : marca.cor_clara;
  const txt = escuro ? marca.cor_texto_claro : marca.cor_principal_escura;
  const sub = escuro ? 'rgba(255,255,255,.72)' : marca.cor_principal;
  const linha = escuro ? 'rgba(255,255,255,.55)' : marca.cor_principal;
  const lg = logo(escuro ? marca.logo_branco : marca.logo_escuro);
  const story = h === 1920, pad = story ? '230px 96px' : '96px';
  const t = slide.titulo || '';
  const tam = slide.tipo === 'frase' ? (t.length > 70 ? 72 : 88) : (t.length > 55 ? 76 : t.length > 30 ? 92 : 112);
  const contador = total > 1 ? `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}` : '';

  const foto = imagem64(slide.imagem, base);
  const veu = slide.veu || 'esquerda';
  const corVeu = escuro ? marca.cor_principal_escura : '#FFFFFF';
  // Claro: véu branco suave (a foto mantém as cores); escuro: véu cinza da marca.
  const a = escuro ? ['', 'F2', 'EE', 'EE'] : ['F0', 'D9', 'D9', 'D9'];
  const gradVeu = { esquerda: `linear-gradient(90deg, ${corVeu}${a[0]} 0%, ${corVeu}${a[1]} ${escuro ? 34 : 26}%, ${corVeu}00 ${escuro ? 68 : 56}%)`,
    baixo: escuro ? `linear-gradient(0deg, ${corVeu} 0%, ${corVeu}EE 38%, ${corVeu}00 70%)` : `linear-gradient(0deg, #FFFFFFFA 0%, #FFFFFFF2 34%, #FFFFFF00 58%)`,
    cima: escuro ? `linear-gradient(180deg, ${corVeu} 0%, ${corVeu}EE 34%, ${corVeu}00 62%)` : `linear-gradient(180deg, #FFFFFFF5 0%, #FFFFFFE6 ${h === 1920 ? 30 : 26}%, #FFFFFF00 ${h === 1920 ? 48 : 50}%)`, nenhum: 'none' }[veu];
  const filtro = slide.filtro === 'pb' ? 'filter:grayscale(1) contrast(1.06) brightness(1.03);' : '';
  const moldura = foto && slide.moldura;
  const camadaFoto = foto && !moldura ? `<div class="foto" style="background-image:url('${foto}');background-position:${slide.foco || 'center'};${filtro}"></div><div class="veu" style="background:${gradVeu}"></div><div class="veu" style="background:linear-gradient(180deg, ${corVeu}${escuro ? 'D9' : 'B3'} 0%, ${corVeu}00 ${h === 1920 ? 14 : 17}%)"></div>${escuro ? '' : `<div class="veu" style="background:linear-gradient(0deg, #FFFFFFE6 0%, #FFFFFF00 ${h === 1920 ? 12 : 14}%)"></div>`}` : '';
  const lista = (slide.lista || []).map(it => {
    const [ic, tx] = typeof it === 'string' ? ['check', it] : [it.icone, it.texto];
    return `<li><span class="ic">${icone(ic)}</span><span>${realce(tx)}</span></li>`;
  }).join('');
  const botao = slide.botao ? `<div class="botao"><span class="bic">${icone('calendario', 38)}</span><span>${realce(slide.botao)}</span></div>` : '';
  const etiquetas = (slide.etiquetas || []).map(e =>
    `<div class="etq" style="left:${e.x}%;top:${e.y}%"><i></i>${esc(e.texto)}</div>`).join('');

  let meio;
  if (moldura) {
    meio = `<div class="meio rico" style="justify-content:center">
      ${slide.tag ? `<span class="tag">${esc(slide.tag)}</span>` : ''}
      <h1 style="font-size:${slide.tam || 84}px">${realce(t)}</h1>
      <div class="moldura" style="background-image:url('${foto}');background-position:${slide.foco || 'center'};${filtro}"></div>
      ${slide.texto ? `<p>${realce(slide.texto)}</p>` : ''}
      ${botao}</div>`;
  } else if (foto || slide.tipo === 'destaque') {
    const pos = slide.posicao || (veu === 'baixo' ? 'base' : veu === 'cima' ? 'topo' : 'centro');
    const just = { base: 'flex-end', topo: 'flex-start', centro: 'center' }[pos];
    meio = `<div class="meio rico" style="justify-content:${just};padding-top:${pos === 'topo' ? (h === 1920 ? 90 : 60) : 0}px;max-width:${veu === 'esquerda' ? '56%' : '100%'}">
      ${slide.tag ? `<span class="tag">${esc(slide.tag)}</span>` : ''}
      <h1 style="font-size:${slide.tam || (t.length > 40 ? 78 : 96)}px">${realce(t)}</h1>
      ${slide.texto ? `<div class="fio"></div><p>${realce(slide.texto)}</p>` : (lista ? '<div class="fio"></div>' : '')}
      ${lista ? `<ul class="lista">${lista}</ul>` : ''}
      ${botao}</div>${etiquetas}`;
  } else if (slide.tipo === 'cta') {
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
.foto{position:absolute;inset:0;background-size:cover}
.veu{position:absolute;inset:0}
.moldura{width:100%;aspect-ratio:16/9;border-radius:28px;background-size:cover;margin:56px 0 44px;box-shadow:0 30px 60px rgba(0,0,0,.25)}
.topo,.meio,.rodape{position:relative;z-index:2}
.rico p{font-size:30px;max-width:520px}
.lista{list-style:none;padding:0;margin:0 0 8px;display:flex;flex-direction:column;gap:26px}
.lista li{display:flex;align-items:center;gap:22px;font-size:28px;line-height:1.3;color:${txt}}
.lista .ic{flex:none;width:66px;height:66px;border-radius:50%;border:1.5px solid ${linha};display:flex;align-items:center;justify-content:center}
.botao{margin-top:54px;align-self:flex-start;display:flex;align-items:center;gap:22px;padding:22px 40px 22px 30px;border-radius:60px;
 background:#FFFFFF;color:${escuro ? marca.cor_principal_escura : marca.cor_principal};font-size:28px;letter-spacing:1px;${escuro ? '' : `border:2px solid ${marca.cor_principal};box-shadow:0 10px 30px rgba(0,0,0,.08)`}}
.botao em{font-style:normal;font-weight:400}
.bic{display:flex;padding-right:22px;border-right:1.5px solid currentColor}
.etq{position:absolute;z-index:3;transform:translate(-50%,-50%);display:flex;align-items:center;gap:14px;white-space:nowrap;
 padding:16px 32px 16px 20px;border-radius:40px;font-size:28px;letter-spacing:1px;
 color:${escuro ? '#fff' : marca.cor_principal};background:${escuro ? 'rgba(78,79,82,.72)' : 'rgba(255,255,255,.88)'};border:1.5px solid ${escuro ? 'rgba(255,255,255,.75)' : marca.cor_principal};backdrop-filter:blur(6px);box-shadow:0 8px 24px rgba(0,0,0,.08)}
.etq i{width:12px;height:12px;border-radius:50%;background:currentColor;box-shadow:0 0 0 6px rgba(98,99,101,.18)}
.rodape{display:flex;justify-content:space-between;font-size:20px;letter-spacing:6px;text-transform:uppercase;color:${sub}}
</style></head><body>
${camadaFoto}
${foto && !moldura ? '' : curva(txt)}
${topo}
${meio}
<div class="rodape"><span>${esc(marca.rt_cro || marca.cidade)}</span><span>${contador}</span></div>
</body></html>`;
}


// ===================== ESTILO "PRO" =====================
// Inspirado em posts de clínicas de alto padrão: fundo branco, imagem grande com cores originais,
// título em sans-serif fino + palavra-chave grande em negrito na cor da marca, botão preenchido,
// ícones, etiquetas e detalhes gráficos (curvas e pontos) na cor da marca.
function htmlPro(slide, { formato, idx, total, base }) {
  const [w, h] = TAM[formato] || TAM.feed;
  const story = h === 1920;
  const C = marca.cor_principal, CE = marca.cor_principal_escura;
  const foto = imagem64(slide.imagem, base);
  const lg = logo(marca.logo_escuro), lgB = logo(marca.logo_branco);
  const t = slide.titulo || '';
  const titulo = esc(t).replace(/\*(.+?)\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  const layout = slide.layout || (slide.tipo === 'cta' ? 'cta' : slide.moldura ? 'moldura' : slide.etiquetas ? 'etiquetas' : 'lado');
  const lista = (slide.lista || []).map(it => {
    const [ic, tx] = typeof it === 'string' ? ['check', it] : [it.icone, it.texto];
    return `<li><span class="ic">${icone(ic, 38)}</span><span>${realce(tx)}</span></li>`; }).join('');
  const botao = slide.botao ? `<div class="botao"><span class="bic">${icone('calendario', 40)}</span><span>${realce(slide.botao)}</span></div>` : '';
  const tag = slide.tag ? `<span class="tag">${esc(slide.tag)}</span>` : '';
  const pad = story ? 90 : 80, topo = story ? 210 : 80;
  const etq = (slide.etiquetas || []).map(e => `<div class="etq" style="left:${e.x}%;top:${e.y}%"><i></i>${esc(e.texto)}</div>`).join('');
  const contador = total > 1 ? `${String(idx + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}` : '';

  let corpo = '';
  if (layout === 'lado') {
    corpo = `<div class="img lado" style="background-image:url('${foto}');background-position:${slide.foco || 'right center'}"></div>
      <div class="veu" style="background:linear-gradient(90deg,#fff 0%,#fffffff2 ${story ? 40 : 36}%,#fff0 ${story ? 70 : 62}%)"></div>
      <div class="col" style="width:${story ? 70 : 56}%">${tag}<h1>${titulo}</h1><div class="fio"></div>
        ${slide.texto ? `<p>${realce(slide.texto)}</p>` : ''}${lista ? `<ul>${lista}</ul>` : ''}${botao}</div>`;
  } else if (layout === 'etiquetas') {
    corpo = `<div class="img" style="background-image:url('${foto}');background-position:${slide.foco || 'center bottom'}"></div>
      <div class="veu" style="background:linear-gradient(180deg,#fff 0%,#fffffff0 ${story ? 30 : 27}%,#fff0 ${story ? 46 : 45}%)"></div>
      <div class="col centro">${tag}<h1>${titulo}</h1></div>${etq}`;
  } else if (layout === 'moldura') {
    corpo = `<div class="col">${tag}<h1>${titulo}</h1>
      <div class="moldura" style="background-image:url('${foto}');background-position:${slide.foco || 'center'};height:${slide.altura || (story ? 800 : 560)}px"></div>
      ${slide.texto ? `<p class="leg">${realce(slide.texto)}</p>` : ''}${botao}</div>`;
  } else if (layout === 'aviso') {
    const cards = (slide.cartoes || []).map(c => `<div class="card"><span class="ic">${icone(c.icone || 'calendario', 40)}</span>
      <div><small>${esc(c.rotulo)}</small><b>${esc(c.valor)}</b></div></div>`).join('');
    corpo = `<div class="col centro cta">${tag}<h1>${titulo}</h1><div class="fio c"></div>
      <div class="cards">${cards}</div>
      ${slide.texto ? `<p class="leg">${realce(slide.texto)}</p>` : ''}${botao}</div>`;
  } else { // cta
    corpo = `<div class="col centro cta">${lg ? `<img class="logo-g" src="${lg}">` : ''}<div class="fio c"></div>
      <h1>${titulo || 'Agende sua <strong>avaliação</strong>'}</h1>
      <div class="botao">${icone('calendario', 40)}<span>WhatsApp <b>${esc(marca.whatsapp)}</b></span></div>
      <p class="end">${esc(marca.endereco)}</p>${marca.instagram ? `<p class="end">${esc(marca.instagram)}</p>` : ''}</div>`;
  }

  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;700;800&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;position:relative;overflow:hidden;font-family:Montserrat,sans-serif;color:${CE};
 background:radial-gradient(120% 80% at 0% 0%,#fff 40%,#F1F2F3 100%)}
.img{position:absolute;inset:0;background-size:cover}
.img.lado{left:${story ? 18 : 30}%}
.veu{position:absolute;inset:0}
.logo{position:absolute;left:${pad}px;top:${story ? 130 : 70}px;height:${story ? 64 : 58}px;z-index:5}
.col{position:absolute;left:${pad}px;right:${pad}px;top:${topo + (story ? 100 : 90)}px;z-index:4;display:flex;flex-direction:column}
.col.centro{align-items:center;text-align:center}
.col.cta{top:0;bottom:0;justify-content:center}
.col.baixo{top:auto;bottom:${story ? 260 : 150}px}
.tag{align-self:flex-start;font-size:22px;font-weight:600;letter-spacing:5px;text-transform:uppercase;color:${C};
 border:2px solid ${C};border-radius:40px;padding:10px 24px;margin-bottom:34px}
.centro .tag{align-self:center}
h1{font-weight:300;font-size:${slide.tam || (story ? 66 : 62)}px;line-height:1.12;color:${C};letter-spacing:-1px}
h1 strong{display:block;font-weight:800;font-size:1.75em;line-height:1.02;color:${CE};letter-spacing:-2px}
.fio{width:90px;height:5px;border-radius:3px;background:${C};margin:36px 0 34px}
.fio.c{margin:44px auto}
p{font-size:30px;line-height:1.5;color:#6E6F72;max-width:540px}
.leg{margin-top:34px;max-width:none}
.centro p{max-width:none}
ul{list-style:none;display:flex;flex-direction:column;gap:22px;margin-top:4px}
li{display:flex;align-items:center;gap:22px;font-size:29px;font-weight:500;line-height:1.25;color:${CE}}
.ic{flex:none;width:74px;height:74px;border-radius:50%;background:#fff;border:2px solid ${C};color:${C};display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,.06)}
.botao{margin-top:46px;align-self:flex-start;display:flex;align-items:center;gap:20px;background:${C};color:#fff;border-radius:60px;
 padding:24px 44px 24px 32px;font-size:30px;font-weight:400;box-shadow:0 14px 30px rgba(78,79,82,.28)}
.botao em,.botao b{font-style:normal;font-weight:700}
.bic{display:flex;padding-right:20px;border-right:2px solid rgba(255,255,255,.6)}
.centro .botao{align-self:center}
.moldura{position:relative;flex:none;width:100%;margin-top:44px;border-radius:36px;background-size:cover;z-index:3;
 box-shadow:0 30px 60px rgba(0,0,0,.15)}
.moldura:after{content:"";position:absolute;inset:-14px;border:2px solid ${C};border-radius:46px;opacity:.35}
.etq{position:absolute;z-index:6;transform:translate(-50%,-50%);display:flex;align-items:center;gap:14px;white-space:nowrap;
 background:${C};color:#fff;border-radius:40px;padding:16px 32px 16px 20px;font-size:28px;font-weight:500;box-shadow:0 12px 26px rgba(0,0,0,.18)}
.etq i{width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.3)}
.logo-g{width:600px}
.cards{display:flex;flex-direction:column;gap:26px;width:100%;margin-top:10px}
.card{display:flex;align-items:center;gap:28px;text-align:left;background:#fff;border-radius:28px;padding:30px 36px;
 border:2px solid #E4E5E6;box-shadow:0 16px 36px rgba(0,0,0,.06)}
.card small{display:block;font-size:24px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:${C}}
.card b{display:block;font-size:52px;font-weight:800;color:${CE};letter-spacing:-1px;margin-top:6px}
.cta h1{font-size:62px}
.cta .botao{margin-top:56px}
.end{margin-top:24px;font-size:24px;color:#6E6F72}
.deco{position:absolute;z-index:2;pointer-events:none}
.pontos{right:${pad}px;top:${story ? 140 : 76}px;display:grid;grid-template-columns:repeat(5,10px);gap:16px;z-index:5}
.pontos i{width:8px;height:8px;border-radius:50%;background:${C};opacity:.45}
.barra{position:absolute;z-index:6;left:${pad}px;right:${pad}px;bottom:${story ? 120 : 48}px;height:64px;border-radius:40px;
 background:${C};color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 34px;font-size:20px;letter-spacing:1.5px}
.barra b{font-weight:700}
</style></head><body>
${corpo}
<svg class="deco" style="right:-120px;bottom:${story ? 260 : 120}px;width:${Math.round(w*0.75)}px" viewBox="0 0 800 400" fill="none" stroke="${C}" stroke-opacity=".35" stroke-width="2.5"><path d="M0 380 C 260 330, 560 220, 800 20"/><path d="M60 400 C 330 350, 600 250, 820 70"/></svg>
${layout !== 'cta' ? `<img class="logo" src="${lg}">` : ''}
${layout !== 'cta' ? `<div class="deco pontos">${'<i></i>'.repeat(15)}</div>` : ''}
<div class="barra"><span>${esc(marca.rt_cro)}</span><span>${contador ? contador + '  ·  ' : ''}<b>${esc(marca.whatsapp)}</b></span></div>
</body></html>`;
}

async function renderizar(browser, slide, opts, saida) {
  const [w, h] = TAM[opts.formato] || TAM.feed;
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent((opts.estilo === 'pro' ? htmlPro : html)(slide, opts), { waitUntil: 'networkidle', timeout: 20000 }).catch(() => {});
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
      const opts = { estilo: post.estilo || 'escuro', formato: post.formato || 'feed', total: post.slides.length, base: path.dirname(path.resolve(o.lote)) };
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
