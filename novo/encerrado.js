/* ===== Supercopa 2026 encerrada: resultado final, reprises e fim de votação/quiz/chat ===== */
(function () {
'use strict';
var REPLAYS = [['Sábado 28/11 · Fase de grupos', '_X4v0yLfQOs'], ['Domingo 29/11 · Quartas de final', 'puGtaGyJPOU'], ['Domingo 29/11 · Semifinais e final', 'ywVD8WcGtD0']];
var ESC = { 'Equipe UVI': 'equipe-uvi', 'ES VÔLEI': 'es-volei', 'União vôlei': 'uniao-volei', 'CTVA Voleibol': 'ctva-voleibol', 'Super Vôlei': 'super-volei', 'CT das Montanhas': 'ct-das-montanhas', 'RPB Volei': 'rpb-volei', 'Supra Vôlei': 'supra-volei' };
var NOMEQ = { 'ES VÔLEI': 'ES Vôlei', 'União vôlei': 'União Vôlei', 'RPB Volei': 'RPB Vôlei' };
var MM = [['Final', 'ES VÔLEI', 'Equipe UVI', [[23, 25], [20, 25]]], ['Semifinal 1', 'ES VÔLEI', 'União vôlei', [[20, 25], [25, 16], [15, 12]]], ['Semifinal 2', 'Equipe UVI', 'CTVA Voleibol', [[25, 19], [25, 16]]], ['Quartas 1', 'Super Vôlei', 'ES VÔLEI', [[14, 25], [23, 25]]], ['Quartas 2', 'União vôlei', 'CT das Montanhas', [[25, 19], [25, 22]]], ['Quartas 3', 'Equipe UVI', 'RPB Volei', [[25, 16], [25, 16]]], ['Quartas 4', 'Supra Vôlei', 'CTVA Voleibol', [[22, 25], [15, 25]]]];
var GALERA = [['Bruno Martins', '27', 'RPB Volei', 75, '39,7'], ['Pedro Henrique Caxias', '33', 'Alpha Vôlei', 41, '21,7'], ['Gabriel Bozzi', '10', 'CT das Montanhas', 29, '15,3']];
var QUIZ = [['Igor', '40 de 40 · 4min16s'], ['Felipe Eugênio Cock Moreno', '40 de 40 · 13min40s'], ['Lucas da Silva Correa', '39 de 40 · 3min06s']];
var MED = ['🥇', '🥈', '🥉'];
var nq = function (t) { return NOMEQ[t] || t; };
var esc = function (t) { return '<img src="novo/escudos/' + ESC[t] + '.png" alt="" loading="lazy">'; };

var css = document.createElement('style');
css.textContent = '#homePage>[onclick*="cadastroAtletasPage"]{display:none!important}'
 + '.rf{position:fixed;inset:0;z-index:9000;background:#eef3fc;overflow-y:auto;-webkit-overflow-scrolling:touch;color:#0d1b3d;font-family:Barlow,system-ui,sans-serif;padding-bottom:calc(30px + env(safe-area-inset-bottom,0px))}'
 + '.rf-hd{position:relative;background:linear-gradient(160deg,#1b52e0,#0b1f5c);color:#fff;padding:calc(14px + env(safe-area-inset-top,0px)) 18px 26px;overflow:hidden}'
 + '.rf-hd:before{content:"";position:absolute;inset:0;background:url(novo/fotos/capa-2026.webp) center 30%/cover;opacity:.22;mix-blend-mode:luminosity}'
 + '.rf-hd>*{position:relative}.rf-x{border:0;background:rgba(255,255,255,.18);color:#fff;width:40px;height:40px;border-radius:12px;font-size:20px;cursor:pointer}'
 + '.rf-hd small{display:block;margin-top:14px;font:700 11px Barlow;letter-spacing:2px;text-transform:uppercase;color:#f4c542}'
 + '.rf-hd h1{font:800 40px/.95 "Barlow Condensed",sans-serif;text-transform:uppercase;margin:6px 0 8px}.rf-hd p{font-size:14px;opacity:.9;line-height:1.45;margin:0}'
 + '.rf-s{padding:18px 14px 0}.rf-s>h2{font:800 22px "Barlow Condensed",sans-serif;text-transform:uppercase;color:#0b1f5c;margin:0 4px 10px}'
 + '.rf-pod{display:grid;grid-template-columns:1fr 1fr;gap:10px}.rf-p{background:#fff;border:1px solid #e3eaf8;border-radius:18px;padding:14px;text-align:center}'
 + '.rf-p img{width:64px;height:64px;object-fit:contain}.rf-p small{display:block;font:700 10px Barlow;letter-spacing:1.4px;text-transform:uppercase;color:#5d6b8a;margin-top:4px}'
 + '.rf-p b{display:block;font:800 20px/1.05 "Barlow Condensed",sans-serif;text-transform:uppercase;margin-top:2px}'
 + '.rf-p.c{grid-column:1/-1;background:linear-gradient(140deg,#0b1f5c,#1b52e0);color:#fff;border:2px solid #f4c542}.rf-p.c img{width:92px;height:92px}.rf-p.c small{color:#f4c542}.rf-p.c b{font-size:30px}'
 + '.rf-j{background:#fff;border:1px solid #e3eaf8;border-radius:16px;padding:12px 14px;margin-bottom:8px}.rf-j>small{font:700 10px Barlow;letter-spacing:1.4px;text-transform:uppercase;color:#1b52e0}'
 + '.rf-t{display:flex;align-items:center;gap:10px;margin-top:6px;color:#8592b0}.rf-t img{width:28px;height:28px;object-fit:contain}.rf-t span{flex:1;min-width:0;font-weight:600}.rf-t b{font:800 22px "Barlow Condensed",sans-serif}'
 + '.rf-t.w{color:#0b1f5c}.rf-t.w span{font-weight:800}.rf-j p{margin:6px 0 0;font-size:12px;color:#5d6b8a}'
 + '.rf-ch{display:block;width:100%;border-radius:16px}.rf-c{background:#fff;border:1px solid #e3eaf8;border-radius:18px;padding:6px 14px}'
 + '.rf-li{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #eef2fa}.rf-li:first-child{border-top:0}.rf-li>b{font-size:24px;width:28px;text-align:center}'
 + '.rf-li strong{display:block;font-size:15px}.rf-li small{color:#5d6b8a;font-size:12.5px}'
 + '.rf-v{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #e3eaf8;border-radius:16px;padding:10px;margin-bottom:8px;text-decoration:none;color:#0d1b3d}'
 + '.rf-v i{flex-shrink:0;width:112px;aspect-ratio:16/9;border-radius:10px;background:#050d24 center/cover;position:relative}'
 + '.rf-v i:after{content:"▶";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:20px;font-style:normal;text-shadow:0 2px 8px #000}'
 + '.rf-v b{display:block;font-size:14.5px}.rf-v small{color:#5d6b8a;font-size:12px}';
document.head.appendChild(css);

function jogo(j) {
  var sa = j[3].filter(function (x) { return x[0] > x[1]; }).length, sb = j[3].length - sa, wa = sa > sb;
  return '<div class="rf-j"><small>' + j[0] + '</small><div class="rf-t' + (wa ? ' w' : '') + '">' + esc(j[1]) + '<span>' + nq(j[1]) + '</span><b>' + sa + '</b></div><div class="rf-t' + (wa ? '' : ' w') + '">' + esc(j[2]) + '<span>' + nq(j[2]) + '</span><b>' + sb + '</b></div><p>' + j[3].map(function (x) { return x[0] + '-' + x[1]; }).join(' · ') + '</p></div>';
}
function replays() {
  return REPLAYS.slice().reverse().map(function (r) { var u = 'https://www.youtube.com/live/' + r[1];
    return '<a class="rf-v" href="' + u + '" target="_blank" rel="noopener"><i style="background-image:url(https://i.ytimg.com/vi/' + r[1] + '/hqdefault.jpg)"></i><span><b>' + r[0] + '</b><small>Reprise no YouTube</small></span></a>'; }).join('');
}
function lista(arr, fmt) { return '<div class="rf-c">' + arr.map(function (x, i) { var f = fmt(x); return '<div class="rf-li"><b>' + MED[i] + '</b><div><strong>' + f[0] + '</strong><small>' + f[1] + '</small></div></div>'; }).join('') + '</div>'; }

window.scFim = function (sec) {
  var old = document.getElementById('rfim'); if (old) old.remove();
  var d = document.createElement('div'); d.id = 'rfim'; d.className = 'rf';
  d.innerHTML = '<div class="rf-hd"><button class="rf-x" type="button" aria-label="Fechar">←</button><small>Supercopa 2026 · Resultado final</small><h1>Equipe UVI campeã</h1><p>A Equipe UVI, de Itaperuna (RJ), venceu o ES Vôlei por 2 sets a 0 na final de 29/11 e conquistou a 6ª edição.</p></div>'
    + '<div class="rf-s" id="rf-pod"><div class="rf-pod"><div class="rf-p c">' + esc('Equipe UVI') + '<small>🏆 Campeã</small><b>Equipe UVI</b></div><div class="rf-p">' + esc('ES VÔLEI') + '<small>🥈 Vice</small><b>ES Vôlei</b></div><div class="rf-p">' + esc('União vôlei') + '<small>Semifinalista</small><b>União Vôlei</b></div><div class="rf-p" style="grid-column:1/-1">' + esc('CTVA Voleibol') + '<small>Semifinalista</small><b>CTVA Voleibol</b></div></div></div>'
    + '<div class="rf-s" id="rf-replays"><h2>Reveja os jogos</h2>' + replays() + '</div>'
    + '<div class="rf-s" id="rf-mm"><h2>Placares do mata-mata</h2>' + MM.map(jogo).join('') + '</div>'
    + '<div class="rf-s" id="rf-ch"><h2>Chaveamento final</h2><img class="rf-ch" src="novo/fotos/chaveamento-2026.webp" alt="Chaveamento final com a Equipe UVI campeã" loading="lazy"></div>'
    + '<div class="rf-s" id="rf-galera"><h2>Destaque da Galera</h2>' + lista(GALERA, function (g) { return [g[0] + ' · nº ' + g[1], nq(g[2]) + ' · ' + g[3] + ' votos (' + g[4] + '%)']; }) + '</div>'
    + '<div class="rf-s" id="rf-quiz"><h2>Campeões do quiz</h2>' + lista(QUIZ, function (q) { return [q[0], q[1]]; }) + '</div>';
  document.body.appendChild(d);
  d.querySelector('.rf-x').onclick = function () { d.remove(); };
  var alvo = sec && d.querySelector('#rf-' + sec); if (alvo) setTimeout(function () { d.scrollTop = alvo.offsetTop - 10; }, 30);
};

/* atalhos do Guia: troca votar/jogar/ao vivo pelos resultados e tira o que encerrou */
function ajustaTiles(tiles) {
  for (var i = tiles.length - 1; i >= 0; i--) {
    var l = tiles[i].l || '';
    if (/^(Cadastrar Atletas|Chat da galera)$/i.test(l)) tiles.splice(i, 1);
    else if (/^Votar Destaque$/i.test(l)) tiles[i] = { l: 'Destaque da Galera', on: "scFim('galera')" };
    else if (/^Quiz$/i.test(l)) tiles[i] = { l: 'Quiz', on: "scFim('quiz')" };
    else if (/^Live$/i.test(l)) tiles[i] = { l: 'Reprises', on: "scFim('replays')" };
  }
  if (!tiles.some(function (t) { return t.l === 'Resultado 2026'; })) tiles.unshift({ l: 'Resultado 2026', on: 'scFim()' });
}
/* a skin redefine window.nMaisExtra depois: guarda a dela e roda os ajustes antes */
(function () { var dela = null;
  try { Object.defineProperty(window, 'nMaisExtra', { configurable: true, get: function () { return function (t) { ajustaTiles(t); if (dela) dela(t); }; }, set: function (f) { dela = f; } }); }
  catch (e) { window.nMaisExtra = ajustaTiles; } })();

/* aba Live: só as reprises */
window.loadTransmissaoConfig = function () {
  var el = document.getElementById('transmissaoContent'); if (!el) return;
  el.innerHTML = '<p style="margin:0 0 12px;color:#5d6b8a;font-size:14px">A Supercopa 2026 terminou. As transmissões ficaram gravadas no YouTube:</p>' + replays().replace(/rf-v/g, 'rf-v');
};

/* chat da galera encerrado */
function chatFechado(el) { if (el) el.innerHTML = '<div style="text-align:center;padding:30px 16px;color:#5d6b8a"><div style="font-size:44px">💬</div><b style="display:block;font:800 22px \'Barlow Condensed\',sans-serif;text-transform:uppercase;color:#0b1f5c;margin:8px 0 6px">Chat encerrado</b>O chat ficou aberto durante os dois dias de jogos. Obrigado a todo mundo que torceu com a gente!<br><button type="button" onclick="scFim()" style="margin-top:14px;border:0;background:#1b52e0;color:#fff;font-weight:700;padding:12px 18px;border-radius:12px">Ver o resultado final</button></div>'; }
function trava() { if (window.scChat && !window.scChat._fim) { window.scChat.mount = chatFechado; window.scChat._fim = 1; } }
trava(); document.addEventListener('DOMContentLoaded', trava); window.addEventListener('load', trava);

/* card do campeão na tela inicial abre o resultado */
function liga() { var c = document.getElementById('ncampeao'); var t = c && c.closest('.nt2'); if (t && !t._rf) { t._rf = 1; t.style.cursor = 'pointer'; t.addEventListener('click', function () { scFim(); }); } }
var n = 0, iv = setInterval(function () { liga(); if (++n > 40) clearInterval(iv); }, 500);
})();
