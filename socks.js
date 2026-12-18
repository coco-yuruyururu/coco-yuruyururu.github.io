/* ココの靴下の部屋: 1日1足、No.1から200種類 */
(function (global) {
  "use strict";
  // 基本は男女どちらも履ける落ち着いた色、女の子らしい色は10色中3色(約3割)
  var COLORS = [
    ["ネイビー", "#46536E", "#2B3650"], ["さくら", "#F3CBD3", "#C98A9B"],
    ["グレー", "#A8ADB2", "#73797F"], ["オリーブ", "#939B78", "#646E4C"],
    ["ベージュ", "#DBC7A8", "#AC8F68"], ["ラベンダー", "#D3C8E3", "#A08FBE"],
    ["くすみブルー", "#87A3BC", "#5B7A96"], ["ブラウン", "#A17D66", "#73543F"],
    ["ベリー", "#E0B6C7", "#B57E97"], ["チャコール", "#5D6167", "#3A3E43"]
  ];
  var PATTERNS = ["水玉", "しましま", "ハート", "星", "チェック", "無地"];
  var CHARMS = ["おさかな", "リボン", "お花", "肉球", "イニシャル"];
  var TOTAL = 200;
  // 無地+イニシャルだけのかっこいい靴下(2026-12-18追加)。10足に1足、No.14から。
  // [色index, イニシャル] C=ココ、M=モコ。落ち着いた色中心、色+文字の組み合わせは全部違う。
  // No.1〜13(今日まで含む)と特別なNo.50・100・200は今までのまま。
  var INITIAL_SOCKS = {
    14: [0, "C"], 24: [9, "C"], 34: [2, "C"], 44: [3, "C"], 54: [7, "C"],
    64: [6, "C"], 74: [4, "C"], 84: [9, "M"], 94: [3, "M"], 104: [0, "M"],
    114: [7, "M"], 124: [2, "M"], 134: [1, "C"], 144: [4, "M"], 154: [5, "C"],
    164: [6, "M"], 174: [1, "M"], 184: [8, "C"], 194: [5, "M"]
  };

  function sockInfo(no) {
    var i = no - 1;
    // 並び順: 連続する日は色・柄・飾りの全部が変わる(色だけ変えるのは無し、2026-12-17)。
    // 20日ごとに全色2回・全柄4回・全飾り5回出る並びで、200種類すべて1回ずつ。
    // No.1・No.2は公開済みのまま(No.2さくら水玉・おさかなとNo.40を入れ替え)。
    var q = Math.floor(i / 20), r = i % 20;
    var ci = (r + 2 * q) % 10, p = (r + q) % 5, ch = (r + q) % 4;
    if (no === 2) { ci = 1; p = 0; ch = 0; }
    if (no === 40) { ci = 1; p = 1; ch = 1; }
    var initial = null;
    if (INITIAL_SOCKS[no]) { ci = INITIAL_SOCKS[no][0]; p = 5; ch = 4; initial = INITIAL_SOCKS[no][1]; }
    var c = COLORS[ci];
    var name = c[0] + PATTERNS[p] + "・" + CHARMS[ch] + (initial || "");
    if (no === 50) name = "特別なさくら靴下";
    if (no === 100) name = "金の靴下";
    if (no === 200) name = "記念の虹色靴下";
    return { no: no, name: name, base: c[1], deep: c[2], pattern: p, charm: ch, initial: initial, colorIndex: ci };
  }

  function charmSVG(ch, x, y, color) {
    // 小さな刺繍ワンポイント風
    if (ch === 0) return '<g transform="translate(' + x + ',' + y + ') scale(.72)"><path d="M-10 0 Q-3 -7 5 -2 L11 -7 L10 0 L11 7 L5 2 Q-3 7 -10 0Z" fill="' + color + '"/><circle cx="-4.5" cy="-1" r="1.3" fill="#FFF9EE"/></g>';
    if (ch === 1) return '<g transform="translate(' + x + ',' + y + ') scale(.72)" fill="' + color + '"><path d="M0 0 L-11 -6 Q-13 0 -11 6Z"/><path d="M0 0 L11 -6 Q13 0 11 6Z"/><circle r="3"/></g>';
    if (ch === 2) return '<g transform="translate(' + x + ',' + y + ') scale(.72)" fill="' + color + '">' +
      [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-5.5" rx="3.2" ry="4.8" transform="rotate(' + a + ')"/>'; }).join("") +
      '<circle r="2.5" fill="#FFF3C9"/></g>';
    return '<g transform="translate(' + x + ',' + y + ') scale(.72)" fill="' + color + '"><ellipse cx="0" cy="3" rx="5.6" ry="4.6"/><circle cx="-6.5" cy="-3" r="2.4"/><circle cx="-2.3" cy="-5.6" r="2.6"/><circle cx="2.3" cy="-5.6" r="2.6"/><circle cx="6.5" cy="-3" r="2.4"/></g>';
  }

  function patternSVG(p, uid, deep) {
    // 現代風: 小さく上品な柄、余白を活かす
    var inner = "", w = 28, h = 28;
    if (p === 0) inner = '<circle cx="7" cy="7" r="1.9" fill="#ffffff" opacity=".85"/><circle cx="21" cy="21" r="1.9" fill="#ffffff" opacity=".85"/><circle cx="21" cy="7" r="1.1" fill="' + deep + '" opacity=".35"/><circle cx="7" cy="21" r="1.1" fill="' + deep + '" opacity=".35"/>';
    if (p === 1) { h = 18; inner = '<rect y="0" width="28" height="2.2" fill="#ffffff" opacity=".8"/><rect y="5" width="28" height="1.2" fill="' + deep + '" opacity=".45"/>'; }
    if (p === 2) inner = '<path d="M14 19 C8 14 9.5 7 14 10.5 C18.5 7 20 14 14 19Z" fill="#ffffff" opacity=".85"/>';
    if (p === 3) inner = '<path d="M14 6 L15.6 11 L21 11 L16.8 14.2 L18.2 19.5 L14 16.4 L9.8 19.5 L11.2 14.2 L7 11 L12.4 11Z" fill="#ffffff" opacity=".85"/>';
    if (p === 4) inner = '<rect width="14" height="28" fill="#ffffff" opacity=".32"/><rect width="28" height="14" fill="' + deep + '" opacity=".14"/>';
    return '<pattern id="sp' + uid + '" width="' + w + '" height="' + h + '" patternUnits="userSpaceOnUse">' + inner + '</pattern>';
  }

  // イニシャル字形: Noto Serif Display Medium Italic(Didone系)の輪郭パス。
  // 端末フォントに依存せず、どこでも同じ洗練された刺繍文字になる。
  var INITIAL_GLYPHS = {
    C: { t: "translate(38.77 41.80) scale(0.01973 -0.01973)", d: "M345 -10Q211 -10 136 60Q62 131 62 264Q62 347 89 428Q116 510 170 577Q223 644 300 684Q378 725 479 725Q573 725 622 694Q671 664 671 613Q671 574 642 552Q612 531 566 531Q566 563 565 596Q564 628 556 655Q548 682 528 698Q508 715 472 715Q421 715 378 688Q334 661 298 614Q263 568 238 508Q213 448 200 381Q187 314 187 248Q187 1 361 1Q412 1 446 20Q479 38 501 72Q523 106 540 151Q561 143 561 118Q561 90 538 60Q515 30 467 10Q419 -10 345 -10Z" },
    M: { t: "translate(36.05 42.00) scale(0.02031 -0.02031)", d: "M-21 0 -19 10H0Q40 10 72 21Q105 32 116 75L235 636Q240 655 240 666Q240 690 214 697Q187 704 146 704H127L129 714H353L466 119L807 714H1001L999 704H986Q953 704 926 692Q899 680 890 635L771 77Q770 70 768 62Q767 53 767 48Q767 24 788 17Q808 10 839 10H852L850 0H563L565 10H571Q606 10 628 21Q650 32 658 72L782 650L410 0H376L251 663L127 77Q123 62 123 50Q123 24 150 17Q176 10 220 10H232L230 0Z" }
  };
  function initialSVG(letter, ink, shadow) {
    var gl = INITIAL_GLYPHS[letter];
    // 刺繍らしい控えめな影を下にずらして重ねる
    return '<g transform="translate(.45 .6)"><g transform="' + gl.t + '"><path d="' + gl.d + '" fill="' + shadow + '" opacity=".22"/></g></g>' +
      '<g transform="' + gl.t + '"><path d="' + gl.d + '" fill="' + ink + '"/></g>';
  }

  function sockSVG(no, uid, owned) {
    var s = sockInfo(no);
    var base = s.base, deep = s.deep;
    if (no === 100) { base = "#EBCB7E"; deep = "#B9923F"; }
    if (!owned) { base = "#DDD2BE"; deep = "#B3A487"; }
    var grad = '<linearGradient id="sg' + uid + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".38"/><stop offset=".45" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="' + deep + '" stop-opacity=".28"/></linearGradient>';
    if (owned && (no === 50 || no === 200)) {
      grad += '<linearGradient id="sb' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
        (no === 50
          ? '<stop offset="0" stop-color="#F6D3DA"/><stop offset=".55" stop-color="#EFB3BE"/><stop offset="1" stop-color="#EFD9A7"/>'
          : '<stop offset="0" stop-color="#F3CBD3"/><stop offset=".35" stop-color="#F0DCA6"/><stop offset=".65" stop-color="#BFE0D2"/><stop offset="1" stop-color="#BFD6E4"/>') +
        '</linearGradient>';
      base = "url(#sb" + uid + ")";
    }
    // すっきりした現代風シルエット
    // 無地イニシャルは履き口(上の帯)を作らず、筒がそのまま真っ直ぐ続くすーっとした形
    var body = s.initial
      ? "M33 9 h26 q2 0 2 2 v45 q0 9 8 15 l13 8 q8 5 5.5 13 q-2.5 9 -14 9 H48 q-17 0 -17 -17 V11 q0-2 2-2 Z"
      : "M31 16 h30 v40 q0 9 8 15 l13 8 q8 5 5.5 13 q-2.5 9 -14 9 H48 q-17 0 -17 -17 Z";
    var outline = owned ? "#7A6655" : "#A08B6E";
    return '<svg viewBox="0 0 100 120" role="img" aria-label="No.' + no + ' ' + (owned ? s.name : "まだの靴下") + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><clipPath id="sc' + uid + '"><path d="' + body + '"/></clipPath>' + patternSVG(s.pattern, uid, deep) + grad + '</defs>' +
      '<ellipse cx="52" cy="108" rx="30" ry="5" fill="#4A3B32" opacity=".10"/>' +
      '<path d="' + body + '" fill="' + base + '"/>' +
      (owned ? '<g clip-path="url(#sc' + uid + ')"><rect x="20" y="' + (s.initial ? 6 : 12) + '" width="80" height="' + (s.initial ? 102 : 96) + '" fill="url(#sp' + uid + ')"/>' +
        (s.initial ? "" :
        // かかと・つま先の切り替え(現代風カラーブロック)。無地イニシャルは付けない
        '<path d="M31 84 q9 9 21 8 l-3 9 H48 q-17 0 -17 -17Z" fill="' + deep + '" opacity=".50"/>' +
        '<path d="M69 71 l13 8 q8 5 5.5 13 q-2 7 -11 8.5 q2 -15 -7.5 -29.5Z" fill="#FFF9EE" opacity=".85"/>') +
        '<rect x="20" y="' + (s.initial ? 6 : 12) + '" width="80" height="' + (s.initial ? 102 : 96) + '" fill="url(#sg' + uid + ')"/>' +
        (s.initial ? "" :
        // リブ編み風の細い縦ライン。無地イニシャルは付けない
        '<path d="M38 24 v58 M46 24 v62 M54 24 v52" stroke="#ffffff" stroke-width="1.6" opacity=".28" fill="none"/>') +
        '</g>' : "") +
      '<path d="' + body + '" fill="none" stroke="' + outline + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      // 履き口: リブ + 細い2本ライン。無地イニシャルは履き口自体を作らない
      (s.initial ? "" :
      '<rect x="28" y="7" width="36" height="15" rx="6" fill="' + (owned ? "#FFFBF2" : "#E9DEC9") + '" stroke="' + outline + '" stroke-width="2.2"/>' +
      '<path d="M35 9 v11 M42 9 v11 M49 9 v11 M56 9 v11" stroke="' + deep + '" stroke-width="1.7" opacity=".45"/>' +
      '<path d="M29.5 18.5 h33" stroke="' + deep + '" stroke-width="2" opacity=".75"/>' +
      '<path d="M29.5 21.5 h33" stroke="' + deep + '" stroke-width="1.1" opacity=".45"/>') +
      (owned
        ? (s.initial
          // 無地+イニシャル: ワッペンなし、刺繍の文字だけ
          ? initialSVG(s.initial,
              [1, 4, 5, 8].indexOf(s.colorIndex) >= 0 ? deep : "#F8F0DE",
              [1, 4, 5, 8].indexOf(s.colorIndex) >= 0 ? "#FFFFFF" : "#2E2A26")
          : '<circle cx="46" cy="40" r="11" fill="#FFFBF2" opacity=".55"/>' + charmSVG(s.charm, 46, 40, deep))
        : '<text x="46" y="50" text-anchor="middle" font-size="22" font-weight="bold" fill="#A08B6E">?</text>') +
      (owned && no === 100 ? '<path d="M35 1 l5 6 6-8 6 8 5-6 -1.8 8 H36.8Z" fill="#B9923F"/>' : "") +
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
