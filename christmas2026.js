/* ココ公式サイト クリスマス仕様（2026-12-24・25のみ自動でON、26日に自動でOFF）
   ゆ〜希望 2026-12-23「明日と明後日だけ イブとクリスマスだから ホムペも全体をクリスマス仕様に」「雪とツリーで飾って」
   プレビュー: URLに ?xmas=preview を付けると日付に関係なく表示。
   戻し方: 日付で自動OFFになるので急がなくてよい。完全に外す時は各ページの
   <script src="christmas2026.js?v=20261224a" defer></script> とこのファイルを消すだけ。 */
(function () {
  var now = new Date();
  var jst = new Date(now.getTime() + (9 * 60 + now.getTimezoneOffset()) * 60000);
  var isXmas = jst.getFullYear() === 2026 && jst.getMonth() === 11 &&
               (jst.getDate() === 24 || jst.getDate() === 25);
  var preview = /[?&]xmas=preview/.test(location.search);
  if (!isXmas && !preview) return;
  var eve = preview || jst.getDate() === 24;

  var style = document.createElement('style');
  style.textContent = [
    'body{padding-top:30px !important;}',
    'header{background:linear-gradient(180deg,#FFF3F5 0%,#FFF9EE 70%) !important;}',
    'h2{border-left-color:#7BAF8E !important;}',
    '.xmas-garland{position:fixed;top:0;left:0;right:0;height:30px;z-index:9998;pointer-events:none;',
    'background:radial-gradient(circle at 14px -6px,transparent 17px,#7BAF8E 18px,#6A9E7C 26px,transparent 27px);',
    'background-size:36px 30px;background-repeat:repeat-x;filter:drop-shadow(0 2px 2px rgba(74,59,50,.18));}',
    '.xmas-light{position:absolute;top:19px;width:9px;height:9px;border-radius:50%;',
    'box-shadow:0 0 8px 2px currentColor;animation:xmasTwinkle 1.6s ease-in-out infinite alternate;}',
    '@keyframes xmasTwinkle{from{opacity:.45;transform:scale(.82)}to{opacity:1;transform:scale(1.12)}}',
    '.xmas-banner{text-align:center;font-weight:bold;color:#C4506E;background:#FDECEF;',
    'padding:8px 12px;font-size:1rem;letter-spacing:.06em;}',
    '.xmas-tree{position:fixed;bottom:6px;z-index:9997;pointer-events:none;width:64px;height:auto;',
    'filter:drop-shadow(0 2px 3px rgba(74,59,50,.25));}',
    '.xmas-tree-l{left:4px}.xmas-tree-r{right:4px;transform:scaleX(-1)}',
    '.xmas-deco{position:fixed;bottom:6px;z-index:9997;pointer-events:none;height:auto;',
    'filter:drop-shadow(0 2px 3px rgba(74,59,50,.22));}',
    '.xmas-cake{left:62px;width:54px}.xmas-gifts{right:62px;width:58px}',
    '@media(max-width:480px){.xmas-tree{width:52px;opacity:.95}.xmas-cake{left:50px;width:44px}.xmas-gifts{right:50px;width:46px}}',
    '#xmas-snow{position:fixed;inset:0;z-index:9996;pointer-events:none;}',
    '@media(prefers-reduced-motion:reduce){.xmas-light{animation:none}}'
  ].join('');
  document.head.appendChild(style);

  function treeSVG() {
    /* ゆ〜指示 2026-12-23「もう少しお洒落なツリーで」: 細身で段々の下がり枝、
       くすみグリーン＋シャンパンゴールドのビーズガーランド＋淡ピンクのリボン＋
       パール／ブラッシュのオーナメント＋編みかご風ポット。 */
    return '<svg viewBox="0 0 72 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs><linearGradient id="xg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#8FB49A"/><stop offset="1" stop-color="#5F8A6E"/></linearGradient></defs>' +
      '<path d="M36 2l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#E8C87E"/>' +
      '<path d="M36 14c3 6 8 10 12 13-4 1-7 1-10 0 4 5 9 9 14 12-5 1-9 1-13-1 5 6 11 10 17 13-6 2-11 2-16-1 6 7 13 11 20 14-8 3-17 3-24 0-7 3-16 3-24 0 7-3 14-7 20-14-5 3-10 3-16 1 6-3 12-7 17-13-4 2-8 2-13 1 5-3 10-7 14-12-3 1-6 1-10 0 4-3 9-7 12-13z" fill="url(#xg)"/>' +
      '<path d="M22 34q14 7 28 0M17 50q19 8 38 0M13 66q23 9 46 0" fill="none" stroke="#E8C87E" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="0.1 4.2"/>' +
      '<circle cx="28" cy="30" r="2.6" fill="#F2C4CE"/><circle cx="44" cy="38" r="2.4" fill="#FFF6EC"/>' +
      '<circle cx="24" cy="48" r="2.6" fill="#E8C87E"/><circle cx="40" cy="56" r="2.8" fill="#F2C4CE"/>' +
      '<circle cx="52" cy="62" r="2.4" fill="#FFF6EC"/><circle cx="20" cy="66" r="2.4" fill="#FFF6EC"/>' +
      '<circle cx="34" cy="72" r="2.6" fill="#E8C87E"/>' +
      '<g fill="#EFA9BC"><path d="M36 44l-6-4q-2 4 0 8zM36 44l6-4q2 4 0 8z"/><circle cx="36" cy="44" r="1.8" fill="#E87A90"/></g>' +
      '<path d="M26 82h20l-2.4 12q-.4 2-2.6 2H31q-2.2 0-2.6-2z" fill="#C9A87C"/>' +
      '<path d="M26 86h20M27.5 90h17" stroke="#B08D5F" stroke-width="1.4"/></svg>';
  }

  function cakeSVG() {
    /* ゆ〜追加指示 2026-12-23「それとケーキとかプレゼントとか置いて欲しい」 */
    return '<svg viewBox="0 0 60 52" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="30" cy="46" rx="26" ry="4" fill="#E8C87E"/><rect x="27" y="40" width="6" height="6" fill="#C9A87C"/>' +
      '<path d="M10 40v-12q0-3 3-3h34q3 0 3 3v12z" fill="#FFF6EC"/>' +
      '<path d="M10 28q5 6 10 0q5 6 10 0q5 6 10 0q5 6 10 0v-3q0-3-3-3H13q-3 0-3 3z" fill="#F2C4CE"/>' +
      '<circle cx="18" cy="21" r="3.4" fill="#E87A90"/><circle cx="30" cy="19" r="3.6" fill="#E87A90"/><circle cx="42" cy="21" r="3.4" fill="#E87A90"/>' +
      '<path d="M18 18q1-4 4-5M30 16q1-4 4-5M42 18q1-4 4-5" stroke="#7BAF8E" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="20" cy="35" r="1.8" fill="#F2A7B3"/><circle cx="30" cy="36" r="1.8" fill="#E8C87E"/><circle cx="40" cy="35" r="1.8" fill="#F2A7B3"/></svg>';
  }

  function giftsSVG() {
    return '<svg viewBox="0 0 64 52" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect x="4" y="26" width="28" height="22" rx="3" fill="#F2C4CE"/><rect x="2" y="21" width="32" height="7" rx="3" fill="#EFA9BC"/>' +
      '<rect x="16" y="21" width="4" height="27" fill="#FFF6EC"/>' +
      '<g fill="#E87A90"><path d="M18 21l-7-6q-2 5 1 8zM18 21l7-6q2 5-1 8z"/><circle cx="18" cy="21" r="2.2"/></g>' +
      '<rect x="34" y="32" width="24" height="16" rx="3" fill="#B9D2C0"/><rect x="32" y="28" width="28" height="6" rx="3" fill="#8FB49A"/>' +
      '<rect x="44" y="28" width="4" height="20" fill="#E8C87E"/>' +
      '<g fill="#E8C87E"><path d="M46 28l-6-5q-2 4 1 7zM46 28l6-5q2 4-1 7z"/><circle cx="46" cy="28" r="2"/></g></svg>';
  }

  function decorate() {
    var garland = document.createElement('div');
    garland.className = 'xmas-garland';
    garland.setAttribute('aria-hidden', 'true');
    var colors = ['#F2A7B3', '#FFD66E', '#A8D8EA', '#FFF3F5', '#E87A90'];
    var n = Math.ceil(window.innerWidth / 72);
    for (var i = 0; i < n; i++) {
      var dot = document.createElement('span');
      dot.className = 'xmas-light';
      dot.style.left = (30 + i * 72) + 'px';
      dot.style.background = colors[i % colors.length];
      dot.style.color = colors[i % colors.length];
      dot.style.animationDelay = (i % 5) * 0.32 + 's';
      garland.appendChild(dot);
    }
    document.body.appendChild(garland);

    var header = document.querySelector('header');
    if (header) {
      var banner = document.createElement('div');
      banner.className = 'xmas-banner';
      banner.textContent = eve ? '🎄 クリスマスイブだよ 🎄' : '🎄 メリークリスマス 🎄';
      header.insertAdjacentElement('afterend', banner);
    }

    ['xmas-tree xmas-tree-l', 'xmas-tree xmas-tree-r'].forEach(function (cls) {
      var t = document.createElement('div');
      t.className = cls;
      t.setAttribute('aria-hidden', 'true');
      t.innerHTML = treeSVG();
      document.body.appendChild(t);
    });

    [['xmas-deco xmas-cake', cakeSVG()], ['xmas-deco xmas-gifts', giftsSVG()]].forEach(function (pair) {
      var d = document.createElement('div');
      d.className = pair[0];
      d.setAttribute('aria-hidden', 'true');
      d.innerHTML = pair[1];
      document.body.appendChild(d);
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = document.createElement('canvas');
    canvas.id = 'xmas-snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var flakes = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      var count = Math.min(110, Math.floor(window.innerWidth / 9));
      flakes = [];
      for (var i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * canvas.width, y: Math.random() * canvas.height,
          r: 1.2 + Math.random() * 2.8, s: 0.35 + Math.random() * 0.85,
          drift: Math.random() * Math.PI * 2, o: 0.45 + Math.random() * 0.5
        });
      }
    }
    resize();
    window.addEventListener('resize', resize);
    (function fall() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#FFFFFF';
      flakes.forEach(function (f) {
        f.y += f.s; f.drift += 0.008; f.x += Math.sin(f.drift) * 0.45;
        if (f.y > canvas.height + 6) { f.y = -6; f.x = Math.random() * canvas.width; }
        ctx.globalAlpha = f.o;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(fall);
    })();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorate);
  } else { decorate(); }
})();
