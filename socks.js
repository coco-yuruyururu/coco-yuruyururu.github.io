/* ココの靴下の部屋: 1日1足、No.1から200種類 */
(function (global) {
  "use strict";
  var COLORS = [
    ["さくら", "#F6B8C6", "#E87A90"], ["コーラル", "#F6A48F", "#E2725B"],
    ["クリーム", "#F3E3BC", "#D9B36A"], ["セージ", "#B9CDB4", "#7FA383"],
    ["ミント", "#AEDCCB", "#5FAE97"], ["そら", "#A9CCE3", "#6E9BB8"],
    ["ラベンダー", "#C9BCE0", "#9784BE"], ["バター", "#F2D98C", "#D9AE4A"],
    ["ココア", "#C4A18A", "#96755E"], ["ベリー", "#D98CA6", "#B85C7E"]
  ];
  var PATTERNS = ["水玉", "しましま", "ハート", "星", "チェック"];
  var CHARMS = ["おさかな", "リボン", "お花", "肉球"];
  var TOTAL = 200;

  function sockInfo(no) {
    var i = no - 1;
    var c = COLORS[i % 10], p = Math.floor(i / 10) % 5, ch = Math.floor(i / 50) % 4;
    var name = c[0] + PATTERNS[p] + "・" + CHARMS[ch];
    if (no === 50) name = "特別なさくら靴下";
    if (no === 100) name = "金の靴下";
    if (no === 200) name = "記念の虹色靴下";
    return { no: no, name: name, base: c[1], deep: c[2], pattern: p, charm: ch };
  }

  function charmSVG(ch, x, y, color) {
    if (ch === 0) return '<g transform="translate(' + x + ',' + y + ')"><path d="M-9 0 Q-2 -7 6 -2 L11 -7 L10 0 L11 7 L6 2 Q-2 7 -9 0Z" fill="' + color + '"/><circle cx="-4" cy="-1" r="1.4" fill="#fff"/></g>';
    if (ch === 1) return '<g transform="translate(' + x + ',' + y + ')" fill="' + color + '"><path d="M0 0 L-11 -6 Q-13 0 -11 6Z"/><path d="M0 0 L11 -6 Q13 0 11 6Z"/><circle r="3.2"/></g>';
    if (ch === 2) return '<g transform="translate(' + x + ',' + y + ')" fill="' + color + '">' +
      [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-6" rx="3.6" ry="5.4" transform="rotate(' + a + ')"/>'; }).join("") +
      '<circle r="2.8" fill="#FFF3C9"/></g>';
    return '<g transform="translate(' + x + ',' + y + ')" fill="' + color + '"><ellipse cx="0" cy="3" rx="6" ry="5"/><circle cx="-7" cy="-3" r="2.6"/><circle cx="-2.5" cy="-6" r="2.8"/><circle cx="2.5" cy="-6" r="2.8"/><circle cx="7" cy="-3" r="2.6"/></g>';
  }

  function patternSVG(p, uid, deep) {
    var inner = "";
    if (p === 0) inner = '<circle cx="6" cy="6" r="3.4" fill="#ffffff" opacity=".75"/><circle cx="18" cy="18" r="3.4" fill="#ffffff" opacity=".75"/>';
    if (p === 1) inner = '<rect width="24" height="7" fill="#ffffff" opacity=".55"/>';
    if (p === 2) inner = '<path d="M12 18 C4 11 6 3 12 7 C18 3 20 11 12 18Z" fill="#ffffff" opacity=".8"/>';
    if (p === 3) inner = '<path d="M12 2 L14.5 9 L22 9 L16 13.5 L18 21 L12 16.5 L6 21 L8 13.5 L2 9 L9.5 9Z" fill="#ffffff" opacity=".8"/>';
    if (p === 4) inner = '<rect width="12" height="24" fill="#ffffff" opacity=".4"/><rect width="24" height="12" fill="' + deep + '" opacity=".22"/>';
    return '<pattern id="sp' + uid + '" width="24" height="24" patternUnits="userSpaceOnUse">' + inner + '</pattern>';
  }

  function sockSVG(no, uid, owned) {
    var s = sockInfo(no);
    var base = s.base, deep = s.deep;
    if (no === 100) { base = "#F2C94C"; deep = "#C9962E"; }
    if (!owned) { base = "#D8CBB8"; deep = "#B8A88F"; }
    var grad = "";
    if (owned && (no === 50 || no === 200)) {
      grad = '<linearGradient id="sg' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
        (no === 50
          ? '<stop offset="0" stop-color="#F9C6D3"/><stop offset=".55" stop-color="#F2A7B3"/><stop offset="1" stop-color="#F2D98C"/>'
          : '<stop offset="0" stop-color="#F6B8C6"/><stop offset=".35" stop-color="#F2D98C"/><stop offset=".65" stop-color="#AEDCCB"/><stop offset="1" stop-color="#A9CCE3"/>') +
        '</linearGradient>';
      base = "url(#sg" + uid + ")";
    }
    var body = "M28 18 h34 v42 q0 10 9 16 l14 9 q9 6 6 15 q-3 10 -16 10 H47 q-19 0 -19 -19 Z";
    return '<svg viewBox="0 0 100 120" role="img" aria-label="No.' + no + ' ' + (owned ? s.name : "まだの靴下") + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><clipPath id="sc' + uid + '"><path d="' + body + '"/></clipPath>' + patternSVG(s.pattern, uid, deep) + grad + '</defs>' +
      '<path d="' + body + '" fill="' + base + '"/>' +
      (owned ? '<g clip-path="url(#sc' + uid + ')"><rect x="20" y="14" width="80" height="100" fill="url(#sp' + uid + ')"/>' +
        '<path d="M28 92 q10 10 24 8 l-4 10 H47 q-19 0 -19 -18Z" fill="' + deep + '" opacity=".55"/>' +
        '<path d="M62 60 q9 10 23 17 q-6 8 -15 4 q-9 -5 -8 -21Z" fill="' + deep + '" opacity=".45"/></g>' : "") +
      '<path d="' + body + '" fill="none" stroke="' + deep + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="24" y="8" width="42" height="16" rx="7" fill="' + (owned ? "#FFF9EE" : "#E7DCC8") + '" stroke="' + deep + '" stroke-width="3"/>' +
      '<path d="M33 10 v12 M45 10 v12 M57 10 v12" stroke="' + deep + '" stroke-width="2.4" opacity=".55"/>' +
      (owned ? charmSVG(s.charm, 45, 46, deep) : '<text x="45" y="55" text-anchor="middle" font-size="24" font-weight="bold" fill="#A08B6E">?</text>') +
      (owned && no === 100 ? '<path d="M32 2 l6 7 7-9 7 9 6-7 -2 10 H34Z" fill="#C9962E"/>' : "") +
      '</svg>';
  }

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function grant(storage, today) {
    var count = Math.min(TOTAL, Math.max(0, parseInt(storage.getItem("cocoSocksCount") || "0", 10) || 0));
    var last = storage.getItem("cocoSocksLastDate") || "";
    var isNew = false;
    if (count < TOTAL && last !== today) {
      count += 1; isNew = true;
      storage.setItem("cocoSocksCount", String(count));
      storage.setItem("cocoSocksLastDate", today);
    }
    return { count: count, isNew: isNew, newNo: isNew ? count : null, total: TOTAL };
  }

  var api = { COLORS: COLORS, PATTERNS: PATTERNS, CHARMS: CHARMS, TOTAL: TOTAL, sockInfo: sockInfo, sockSVG: sockSVG, todayKey: todayKey, grant: grant };
  global.CocoSocks = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
