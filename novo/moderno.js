/* ===== Supercopa · app moderno: transições nativas, esqueleto de carregamento, abertura cinematográfica e torcidômetro ===== */
(function () {
'use strict';
var API = 'https://hngwasixgyvnvfanpuax.supabase.co/functions/v1/api';
/* datas dos jogos da próxima edição (AAAA-MM-DD) e horário do 1º saque. Vazio = abertura desligada.
   Para testar: abra o app com ?abertura=1 */
var EDICAO = { dias: [], primeiroSaque: '13:00' };
var Q = new URLSearchParams(location.search);
var $ = function (s, r) { return (r || document).querySelector(s); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

var css = document.createElement('style');
css.textContent =
/* transições: avança da direita, volta da esquerda, como app nativo */
 '.page.active.mv-fwd{animation:mvFwd .42s cubic-bezier(.2,.85,.25,1) both!important}'
+'.page.active.mv-back{animation:mvBack .42s cubic-bezier(.2,.85,.25,1) both!important}'
+'.page.active.mv-up{animation:mvUp .45s cubic-bezier(.2,.85,.25,1) both!important}'
+'@keyframes mvFwd{from{opacity:.2;transform:translate3d(42%,0,0)}to{opacity:1;transform:none}}'
+'@keyframes mvBack{from{opacity:.2;transform:translate3d(-30%,0,0)}to{opacity:1;transform:none}}'
+'@keyframes mvUp{from{opacity:0;transform:translate3d(0,40px,0) scale(.98)}to{opacity:1;transform:none}}'
/* esqueleto */
+'.sk-w{display:flex;flex-direction:column;gap:10px;padding:4px 0}'
+'.sk{position:relative;overflow:hidden;background:#e6ecf7;border-radius:12px}'
+'.sk::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent);animation:skSh 1.2s infinite}'
+'@keyframes skSh{to{transform:translateX(100%)}}'
+'.sk-card{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #e9eef8;border-radius:16px;padding:12px}'
+'.sk-c{width:42px;height:42px;border-radius:50%;flex-shrink:0}.sk-l{height:12px}.sk-l.s{width:55%}.sk-l.m{width:80%}'
/* abertura */
+'#abt{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:#fff;background:radial-gradient(700px 500px at 50% 35%,#2f6bff,#0b2a8f 55%,#050f36);overflow:hidden;transition:opacity .6s,transform .6s}'
+'#abt.saindo{opacity:0;transform:scale(1.06);pointer-events:none}'
+'#abt>*:not(.rai):not(button){position:relative;z-index:1}#abt>button{z-index:2}'
+'#abt .rai{position:absolute;z-index:0;inset:-50%;background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.05) 0 6deg,transparent 6deg 18deg);animation:abRai 18s linear infinite}'
+'@keyframes abRai{to{transform:rotate(360deg)}}'
+'#abt .bola{position:relative;width:118px;height:118px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 10%,#ffe08a 11% 45%,#f4b400 46% 100%);box-shadow:0 18px 40px rgba(0,0,0,.45),inset -10px -14px 0 rgba(0,0,0,.12);animation:abQ 1.1s cubic-bezier(.3,1.6,.5,1) both}'
+'#abt .bola i{position:absolute;inset:0;border-radius:50%;animation:abGira 2.4s linear infinite;background:conic-gradient(from 20deg,transparent 0 40deg,#1b52e0 40deg 75deg,transparent 75deg 160deg,#1b52e0 160deg 195deg,transparent 195deg 280deg,#1b52e0 280deg 315deg,transparent 315deg);-webkit-mask:radial-gradient(circle,transparent 0 30%,#000 31%);mask:radial-gradient(circle,transparent 0 30%,#000 31%);opacity:.9}'
+'@keyframes abGira{to{transform:rotate(360deg)}}'
+'@keyframes abQ{0%{transform:translateY(-120vh) scale(.6)}70%{transform:translateY(10px) scale(1.04)}100%{transform:none}}'
+'#abt img{width:min(62vw,280px);filter:drop-shadow(0 10px 24px rgba(0,0,0,.4));animation:abIn .8s .5s both}'
+'#abt .ab-cd{font:800 15px Barlow,sans-serif;letter-spacing:3px;text-transform:uppercase;color:#f4c542;animation:abIn .8s .8s both}'
+'#abt .ab-tm{font:800 46px/1 "Barlow Condensed",sans-serif;text-transform:uppercase;animation:abIn .8s .95s both;text-align:center;padding:0 16px}'
+'#abt .ab-pl{font:600 13px Barlow,sans-serif;opacity:.8;animation:abIn .8s 1.1s both}'
+'#abt button{position:absolute;bottom:calc(28px + env(safe-area-inset-bottom,0px));border:0;background:rgba(255,255,255,.16);color:#fff;font:700 13px Barlow;letter-spacing:1.5px;text-transform:uppercase;padding:12px 22px;border-radius:999px;animation:abIn .6s 1.4s both}'
+'@keyframes abIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}'
/* torcidômetro */
+'#tcd{margin:12px 0 4px;border-radius:22px;overflow:hidden;background:linear-gradient(150deg,#0b1f5c,#1b52e0);color:#fff;padding:14px;box-shadow:0 10px 26px rgba(27,82,224,.3);animation:nUp .6s both}'
+'#tcd .tc-tt{display:flex;justify-content:space-between;align-items:center;font:700 10px Barlow;letter-spacing:2px;text-transform:uppercase;color:#f4c542}'
+'#tcd .tc-tt em{font-style:normal;color:#ff8a8a;display:flex;align-items:center;gap:6px}#tcd .tc-tt em:before{content:"";width:8px;height:8px;border-radius:50%;background:#ff4d4d;animation:tcP 1s infinite}'
+'@keyframes tcP{50%{opacity:.25}}'
+'#tcd .tc-br{position:relative;height:16px;border-radius:999px;background:#ff8a3d;overflow:hidden;margin:12px 0 8px}'
+'#tcd .tc-br i{position:absolute;left:0;top:0;bottom:0;background:#f4c542;border-radius:999px;transition:width .6s cubic-bezier(.3,1.3,.5,1)}'
+'#tcd .tc-pc{display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;font:800 24px/1 "Barlow Condensed",sans-serif}#tcd .tc-pc span:first-child{color:#f4c542}#tcd .tc-pc span:last-child{color:#ffb27a}'
+'#tcd .tc-bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}'
+'#tcd button{position:relative;border:0;border-radius:16px;padding:12px 8px;font:800 15px "Barlow Condensed",sans-serif;text-transform:uppercase;color:#0b1f5c;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}'
+'#tcd button:active{transform:scale(.93)}#tcd button.a{background:#f4c542}#tcd button.b{background:#ff8a3d}'
+'#tcd button small{display:block;font:700 10px Barlow;letter-spacing:1px;opacity:.75}'
+'.tc1{position:fixed;z-index:9999;pointer-events:none;font:800 22px "Barlow Condensed",sans-serif;color:#f4c542;text-shadow:0 2px 6px rgba(0,0,0,.4);animation:tcUp .8s ease-out forwards}'
+'@keyframes tcUp{to{opacity:0;transform:translateY(-70px) scale(1.4)}}';
document.head.appendChild(css);

/* ---------- 1. transições ---------- */
var ABAS = ['homePage', 'gamesPage', 'tablePage', 'chatLivePage', 'maisPage'], ult = null;
function anima(pg) {
  if (reduz || !pg || pg.id === ult) return;
  var a = ABAS.indexOf(ult), b = ABAS.indexOf(pg.id), cls;
  if (ult == null) cls = 'mv-up'; else if (a >= 0 && b >= 0) cls = b > a ? 'mv-fwd' : 'mv-back'; else if (b >= 0) cls = 'mv-back'; else cls = 'mv-fwd';
  ult = pg.id; pg.classList.remove('mv-fwd', 'mv-back', 'mv-up'); void pg.offsetWidth; pg.classList.add(cls);
  setTimeout(function () { pg.classList.remove(cls); }, 500);
}
new MutationObserver(function (ms) { ms.forEach(function (m) { var t = m.target; if (t.classList && t.classList.contains('page') && t.classList.contains('active')) anima(t); }); })
  .observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['class'] });

/* ---------- 2. esqueleto no lugar de "Carregando…" ---------- */
var SKL = '<div class="sk-w" aria-label="Carregando">' + [0, 1, 2].map(function () { return '<div class="sk-card"><div class="sk sk-c"></div><div style="flex:1;display:flex;flex-direction:column;gap:8px"><div class="sk sk-l m"></div><div class="sk sk-l s"></div></div></div>'; }).join('') + '</div>';
function esqueleto(raiz) {
  var l = (raiz || document.body).querySelectorAll('p,div,span,td');
  for (var i = 0; i < l.length; i++) { var e = l[i];
    if (e.__sk || e.children.length > 1 || e.closest('#abt,#tcd,.sk-w')) continue;
    var t = (e.textContent || '').trim();
    if (/^(\S+\s)?Carregando[\s\S]{0,30}$/i.test(t) && t.length < 45) { e.__sk = 1; var d = document.createElement('div'); d.innerHTML = SKL; e.replaceWith(d.firstChild); }
  }
}
var skT = null;
new MutationObserver(function () { clearTimeout(skT); skT = setTimeout(function () { esqueleto(); }, 30); }).observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener('DOMContentLoaded', function () { esqueleto(); });

/* ---------- 3. abertura cinematográfica no dia do jogo ---------- */
function hojeBR() { return new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); }
function abertura() {
  var forca = Q.get('abertura') === '1', dia = hojeBR();
  if (!forca && EDICAO.dias.indexOf(dia) < 0) return;
  try { if (!forca && sessionStorage.getItem('sc-abt') === dia) return; sessionStorage.setItem('sc-abt', dia); } catch (e) {}
  var alvo = new Date(dia + 'T' + EDICAO.primeiroSaque + ':00-03:00').getTime(), falta = alvo - Date.now();
  var tm = falta > 60e3 ? (function () { var h = Math.floor(falta / 36e5), m = Math.round(falta % 36e5 / 6e4); return 'Faltam ' + (h ? h + 'h' + (m ? ' ' + m + 'min' : '') : m + ' min'); })() : 'É dia de Supercopa!';
  var d = document.createElement('div'); d.id = 'abt';
  d.innerHTML = '<div class="rai"></div><div class="bola"><i></i></div><img src="novo/logo-branco.png" alt="Supercopa AFC"><div class="ab-cd">' + (falta > 60e3 ? 'para o 1º saque' : 'a bola já está rolando') + '</div><div class="ab-tm">' + tm + '</div><div class="ab-pl">Afonso Cláudio · ES</div><button type="button">Entrar no app</button>';
  document.body.appendChild(d);
  if (navigator.vibrate) try { navigator.vibrate([20, 60, 20]); } catch (e) {}
  var sai = function () { d.classList.add('saindo'); setTimeout(function () { d.remove(); }, 650); };
  d.querySelector('button').onclick = sai; if (!forca) setTimeout(sai, 4800);
}
var depoisSplash = function () { (window.__spwFim || Promise.resolve()).then(abertura); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', depoisSplash); else depoisSplash();

/* ---------- 4. torcidômetro (aparece quando há jogo ao vivo) ---------- */
var TC = { jogo: null, casa: 0, visitante: 0, fila: { a: 0, b: 0 }, demo: Q.get('torcida') === 'demo' };
function card() {
  var home = document.getElementById('nhome1') || document.getElementById('homePage'); if (!home) return null;
  var c = document.getElementById('tcd'); if (c) return c;
  c = document.createElement('div'); c.id = 'tcd'; var ref = document.getElementById('nmeu');
  if (ref && ref.parentNode === home) home.insertBefore(c, ref.nextSibling); else home.insertBefore(c, home.firstChild);
  c.addEventListener('click', function (e) { var b = e.target.closest('button[data-l]'); if (!b) return; toque(b.dataset.l, e); });
  return c;
}
function desenha() {
  var c = card(); if (!c) return;
  if (!TC.jogo) { c.style.display = 'none'; return; } c.style.display = '';
  var a = TC.casa + TC.fila.a, b = TC.visitante + TC.fila.b, t = a + b, pa = t ? Math.round(a / t * 100) : 50;
  if (!c.__m) { c.__m = 1; c.innerHTML = '<div class="tc-tt"><span>📣 Torcidômetro</span><em>ao vivo</em></div><div class="tc-pc"><span class="tc-na"></span><span class="tc-nb"></span></div><div class="tc-br"><i></i></div><div class="tc-bt"><button class="a" data-l="a" type="button"></button><button class="b" data-l="b" type="button"></button></div>'; }
  c.querySelector('.tc-br i').style.width = pa + '%';
  c.querySelector('.tc-na').textContent = pa + '%'; c.querySelector('.tc-nb').textContent = (100 - pa) + '%';
  c.querySelector('button.a').innerHTML = 'Torcer · ' + esc(TC.jogo.casa) + '<small>' + a.toLocaleString('pt-BR') + ' toques</small>';
  c.querySelector('button.b').innerHTML = 'Torcer · ' + esc(TC.jogo.visitante) + '<small>' + b.toLocaleString('pt-BR') + ' toques</small>';
}
function toque(l, e) {
  TC.fila[l]++; desenha();
  if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) {}
  var f = document.createElement('div'); f.className = 'tc1'; f.textContent = '+1'; f.style.left = (e.clientX - 10) + 'px'; f.style.top = (e.clientY - 20) + 'px'; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 820);
}
function envia() {
  if (!TC.jogo || TC.demo) { if (TC.demo) { TC.casa += TC.fila.a + Math.round(Math.random() * 6); TC.visitante += TC.fila.b + Math.round(Math.random() * 5); TC.fila = { a: 0, b: 0 }; desenha(); } return; }
  ['a', 'b'].forEach(function (l) {
    var n = TC.fila[l]; if (!n) return; TC.fila[l] = 0;
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ acao: 'torcer', jogo: TC.jogo.id, equipe: l === 'a' ? TC.jogo.casa : TC.jogo.visitante, n: Math.min(n, 40) }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok && j.jogo) { TC.casa = j.casa; TC.visitante = j.visitante; desenha(); } }).catch(function () { TC.fila[l] += n; });
  });
}
function atualiza() {
  if (!TC.demo && window.__TN && !(window.__TN.jogos || []).some(function (j) { return j.status === 'ao_vivo'; })) { TC.jogo = null; desenha(); return; }
  if (TC.demo) { if (!TC.jogo) { TC.jogo = { id: 'DEMO', casa: 'Equipe UVI', visitante: 'ES Vôlei' }; TC.casa = 412; TC.visitante = 368; } desenha(); return; }
  fetch(API + '?action=torcida&t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
    if (!j || !j.ok || !j.jogo || j.jogo.status !== 'ao_vivo') { TC.jogo = null; desenha(); return; }
    TC.jogo = j.jogo; TC.casa = j.casa; TC.visitante = j.visitante; desenha();
  }).catch(function () {});
}
setInterval(envia, 2000);
setInterval(function () { if (!document.hidden) atualiza(); }, 5000);
window.addEventListener('load', function () { setTimeout(atualiza, 1200); });

/* ---------- 5. card Supercopa 2027 (pré-inscrição no site) ---------- */
(function () {
  var st = document.createElement('style');
  st.textContent = '#c27{display:flex;align-items:center;gap:12px;margin-top:10px;padding:14px;border-radius:22px;background:linear-gradient(120deg,#f4c542,#ffd96a);color:#0b1f5c;text-decoration:none;box-shadow:0 8px 22px rgba(244,197,66,.35);animation:nUp .6s both}'
   + '#c27 i{font-style:normal;font:800 30px/1 "Barlow Condensed",sans-serif;background:#0b1f5c;color:#f4c542;border-radius:14px;padding:10px 10px 8px;flex-shrink:0}'
   + '#c27 span{flex:1;min-width:0}#c27 small{display:block;font:700 10px Barlow;letter-spacing:1.6px;text-transform:uppercase;opacity:.8}'
   + '#c27 b{display:block;font:800 20px/1.05 "Barlow Condensed",sans-serif;text-transform:uppercase}#c27 em{font:700 28px/1 Barlow;font-style:normal;opacity:.6}';
  document.head.appendChild(st);
  var tenta = 0, iv = setInterval(function () {
    var nb = document.querySelector('#nhome1 .nb'); if (++tenta > 60) clearInterval(iv);
    if (!nb || document.getElementById('c27')) { if (document.getElementById('c27')) clearInterval(iv); return; }
    var a = document.createElement('a'); a.id = 'c27'; a.href = 'https://www.supercopaafc.com.br/#2027'; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<i>27</i><span><small>Supercopa 2027 · 7ª edição</small><b>Pré-inscrição aberta</b></span><em>›</em>';
    nb.parentNode.insertBefore(a, nb.nextSibling); clearInterval(iv);
  }, 500);
})();
})();
