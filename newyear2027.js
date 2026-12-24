/* ココ公式サイト お正月仕様 v4（日本時間 2027-01-01〜01-03のみ自動ON、1/4自動OFF）
   ゆ〜承認 2026-12-25：柔らかい色、絵は固くなくココ漫画風ゆるかわ手描き、飾り多め。
   飾り画像は承認見本 preview-v4.jpg から切り出した手描き素材（newyear2027/）。
   プレビュー: ?newyear=preview ／ christmas2026.js とは独立（期間が重ならない）。 */
(function () {
  'use strict';
  if (window.__cocoNewYear2027) return;
  window.__cocoNewYear2027 = true;

  function jstParts() {
    try {
      var parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = Number(p.value); });
      return o;
    } catch (e) {
      var now = new Date();
      var jst = new Date(now.getTime() + (9 * 60 + now.getTimezoneOffset()) * 60000);
      return { year: jst.getFullYear(), month: jst.getMonth() + 1, day: jst.getDate() };
    }
  }
  var d = jstParts();
  var isNewYear = d.year === 2027 && d.month === 1 && d.day >= 1 && d.day <= 3;
  var preview = /[?&]newyear=preview(?:&|$)/.test(location.search);
  if (!isNewYear && !preview) return;

  var A = 'newyear2027/';
  var V = '?v=20270101a';
  var style = document.createElement('style');
  style.textContent = [
    'body{padding-top:30px !important;}',
    'header{background:linear-gradient(180deg,#FFF9EF 0%,#FFF0DF 78%) !important;}',
    'h2{border-left-color:#F0A8B4 !important;}',
    '.ny-top{position:fixed;top:0;left:0;right:0;height:30px;z-index:9998;pointer-events:none;',
    'background:radial-gradient(circle at 10px -4px,transparent 13px,#F7C3CB 14px);background-size:28px 30px;',
    'filter:drop-shadow(0 2px 3px rgba(220,150,140,.28));}',
    '.ny-banner{position:relative;text-align:center;font-weight:bold;color:#A94F59;letter-spacing:.12em;',
    'background:linear-gradient(90deg,#F9D2D8,#FBE7DC 50%,#F9D2D8);padding:14px 54px 12px;font-size:1.08rem;',
    'margin:12px 12px;border-radius:46% 54% 52% 48%/38px 42px 40px 44px;overflow:hidden;',
    'box-shadow:0 3px 10px rgba(220,150,140,.25);border:1px solid rgba(227,185,110,.65);}',
    '.ny-banner small{display:block;letter-spacing:.34em;font-size:.62rem;color:#B98A45;margin-top:2px;font-weight:normal;}',
    '.ny-orn{position:fixed;z-index:9997;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(190,130,110,.22));}',
    '.ny-orn img,.ny-fan img{display:block;width:100%;height:auto;}',
    '.ny-branch{top:24px;width:190px}.ny-branch-l{left:0}.ny-branch-r{right:0;transform:scaleX(-1)}',
    '.ny-lantern{top:58px;width:58px;transform-origin:50% 0;animation:ny-sway 4.6s ease-in-out infinite alternate;}',
    '.ny-lantern-l{left:4px}.ny-lantern-r{right:4px;animation-delay:-2.2s}',
    '.ny-shime{top:26px;left:50%;transform:translateX(-50%);width:76px;}',
    '.ny-kado{bottom:4px;width:62px}.ny-kado-l{left:3px}.ny-kado-r{right:3px;transform:scaleX(-1)}',
    '.ny-side{bottom:126px;width:54px}.ny-maneki{left:4px}.ny-ema{right:4px}',
    '.ny-bottom{bottom:6px;width:62px}.ny-kagami{left:70px}.ny-daruma{right:70px}',
    '.ny-pawfish{bottom:8px;left:50%;transform:translateX(-50%);width:104px;opacity:.96}',
    '.ny-fan{position:absolute;bottom:-4px;width:92px;opacity:.96;pointer-events:none;}',
    '.ny-fan-l{left:-8px}.ny-fan-r{right:-8px;transform:scaleX(-1)}',
    '@keyframes ny-sway{from{rotate:-2.2deg}to{rotate:2.2deg}}',
    '@media(max-width:640px){.ny-branch{width:128px}.ny-lantern{width:44px;top:52px}.ny-shime{width:60px}',
    '.ny-kado{width:48px}.ny-side{width:42px;bottom:104px}.ny-bottom{width:50px}.ny-kagami{left:54px}.ny-daruma{right:54px}',
    '.ny-pawfish{width:82px}.ny-fan{width:66px}.ny-banner{padding-left:42px;padding-right:42px;font-size:1rem}}',
    '@media(max-width:380px){.ny-pawfish{display:none}.ny-side{opacity:.92}}',
    '#ny-petals{position:fixed;inset:0;z-index:9996;pointer-events:none;}',
    '@media(prefers-reduced-motion:reduce){.ny-lantern{animation:none}}'
  ].join('');
  document.head.appendChild(style);

  function orn(cls, file, alt) {
    var div = document.createElement('div');
    div.className = 'ny-orn ' + cls;
    div.setAttribute('aria-hidden', 'true');
    div.innerHTML = '<img src="' + A + file + V + '" alt="">';
    document.body.appendChild(div);
    return div;
  }

  function decorate() {
    var top = document.createElement('div');
    top.className = 'ny-top';
    top.setAttribute('aria-hidden', 'true');
    document.body.appendChild(top);

    var header = document.querySelector('header');
    if (header) {
      var banner = document.createElement('div');
      banner.className = 'ny-banner';
      banner.innerHTML =
        '<span class="ny-fan ny-fan-l"><img src="' + A + 'fan.webp' + V + '" alt=""></span>' +
        'あけましておめでとう<small>HAPPY NEW YEAR</small>' +
        '<span class="ny-fan ny-fan-r"><img src="' + A + 'fan.webp' + V + '" alt=""></span>';
      header.insertAdjacentElement('afterend', banner);
    }

    orn('ny-branch ny-branch-l', 'branch.webp');
    orn('ny-branch ny-branch-r', 'branch.webp');
    orn('ny-lantern ny-lantern-l', 'lantern-pink.webp');
    orn('ny-lantern ny-lantern-r', 'lantern-cream.webp');
    orn('ny-shime', 'shimekazari.webp');
    orn('ny-kado ny-kado-l', 'kadomatsu.webp');
    orn('ny-kado ny-kado-r', 'kadomatsu.webp');
    orn('ny-side ny-maneki', 'maneki.webp');
    orn('ny-side ny-ema', 'ema.webp');
    orn('ny-bottom ny-kagami', 'kagami.webp');
    orn('ny-bottom ny-daruma', 'daruma.webp');
    orn('ny-pawfish', 'paw-fish.webp');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = document.createElement('canvas');
    canvas.id = 'ny-petals';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var parts = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      var count = Math.min(84, Math.floor(window.innerWidth / 13));
      parts = [];
      for (var i = 0; i < count; i++) {
        parts.push({
          x: Math.random() * canvas.width, y: Math.random() * canvas.height,
          r: 1.4 + Math.random() * 2.6, s: 0.25 + Math.random() * 0.55,
          drift: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.45,
          petal: Math.random() < 0.45, rot: Math.random() * Math.PI
        });
      }
    }
    resize();
    window.addEventListener('resize', resize);
    (function fall() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach(function (f) {
        f.y += f.s; f.drift += 0.01; f.x += Math.sin(f.drift) * 0.5; f.rot += 0.008;
        if (f.y > canvas.height + 8) { f.y = -8; f.x = Math.random() * canvas.width; }
        ctx.save();
        ctx.globalAlpha = f.o;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.fillStyle = f.petal ? '#F9CBD6' : '#E9C46A';
        ctx.beginPath();
        if (f.petal) ctx.ellipse(0, 0, f.r * 1.5, f.r * 0.85, 0, 0, Math.PI * 2);
        else ctx.arc(0, 0, f.r * 0.62, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(fall);
    })();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorate);
  } else { decorate(); }
})();
