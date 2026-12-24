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
  var PATTERNS = ["水玉", "しましま", "ハート", "星", "チェック", "無地", "モコいっぱい", "斜め切り替えペア", "夕焼けグラデーション", "星空・流れ星", "波のうねり", "幾何学アート", "半分チェック切り替え", "かかとだけベリー", "つま先にじみピンク", "流れるライン", "大きなモコ横切り", "おさかなの群れ", "斜めに流れる文字"];
  var CHARMS = ["おさかな", "リボン", "お花", "肉球", "イニシャル", "英語文字", "モコ", "アート"];
  var TOTAL = 200;
  // 無地+イニシャルだけのかっこいい靴下(2026-12-18追加)。10足に1足、No.14から。
  // [色index, イニシャル] C=Coco、M=Moko(筆記体の刺繍文字)。落ち着いた色中心、色+文字の組み合わせは全部違う。
  // No.1〜13(今日まで含む)と特別なNo.50・100・200は今までのまま。
  var INITIAL_SOCKS = {
    14: [0, "C"], 24: [9, "C"], 34: [2, "C"], 44: [3, "C"], 54: [7, "C"],
    64: [6, "C"], 74: [4, "C"], 84: [9, "M"], 94: [3, "M"], 104: [0, "M"],
    114: [7, "M"], 124: [2, "M"], 134: [1, "C"], 144: [4, "M"], 154: [5, "C"],
    164: [6, "M"], 174: [1, "M"], 184: [8, "C"], 194: [5, "M"]
  };

  // 英語文字刺繍のかっこいい靴下(2026-12-18追加)。無地にココらしい一言、落ち着いた色中心。
  // [色index, 名前用フレーズ, 刺繍の行分け]
  var PHRASE_SOCKS = {
    17: [0, "What's for snack today?", ["What's for", "snack", "today?"]],
    37: [2, "Lucky day", ["Lucky", "day"]],
    57: [3, "Time for a nap", ["Time for", "a nap"]],
    77: [9, "Fish, please", ["Fish,", "please"]],
    97: [7, "Snack time", ["Snack", "time"]],
    117: [6, "Soft and happy", ["Soft and", "happy"]],
    137: [4, "Good morning", ["Good", "morning"]],
    157: [5, "Sweet dreams", ["Sweet", "dreams"]],
    177: [8, "Be happy", ["Be", "happy"]],
    197: [1, "Purr purr", ["Purr", "purr"]]
  };
  // モコいっぱい柄(2026-12-18追加)。小さいモコが並ぶ柄、色は全部違う。
  var MOKO_SOCKS = { 27: 0, 47: 6, 67: 2, 87: 9, 107: 3, 127: 5, 147: 4, 167: 8, 187: 7 };

  // 意外なデザイン12種類(2026-12-20、ゆ〜承認)。ワンポイント以外のお洒落でカッコいい靴下。
  // [種類1〜12, 色index, 名前]。間隔を空けて散らし、前後の色と重ならない配置。
  var UNUSUAL_SOCKS = {
    11: [1, 0, "ネイビー×ベージュ斜め切り替えペア"],
    28: [2, 8, "夕焼けグラデーション"],
    43: [3, 0, "ネイビー星空・流れ星"],
    59: [4, 6, "くすみブルー波のうねり"],
    72: [5, 9, "チャコール幾何学アート"],
    88: [6, 3, "オリーブ半分チェック切り替え"],
    103: [7, 2, "グレーかかとだけベリー"],
    119: [8, 4, "ベージュつま先にじみピンク"],
    133: [9, 7, "ブラウン流れるライン"],
    148: [10, 1, "さくら大きなモコ横切り"],
    166: [11, 6, "くすみブルーおさかなの群れ"],
    183: [12, 5, "ラベンダー斜めに流れる文字"]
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
    var initial = null, phrase = null, moko = false, unusual = 0;
    if (INITIAL_SOCKS[no]) { ci = INITIAL_SOCKS[no][0]; p = 5; ch = 4; initial = INITIAL_SOCKS[no][1]; }
    if (PHRASE_SOCKS[no]) { ci = PHRASE_SOCKS[no][0]; p = 5; ch = 5; phrase = PHRASE_SOCKS[no]; }
    if (MOKO_SOCKS[no] !== undefined) { ci = MOKO_SOCKS[no]; p = 6; ch = 6; moko = true; }
    if (UNUSUAL_SOCKS[no]) { unusual = UNUSUAL_SOCKS[no][0]; ci = UNUSUAL_SOCKS[no][1]; p = 6 + unusual; ch = 7; }
    var c = COLORS[ci];
    var name = unusual ? UNUSUAL_SOCKS[no][2]
      : moko ? c[0] + "モコいっぱい"
      : phrase ? c[0] + "無地・" + phrase[1]
      : c[0] + PATTERNS[p] + "・" + CHARMS[ch] + (initial ? (initial === "C" ? "Coco" : "Moko") : "");
    if (no === 50) name = "特別なさくら靴下";
    if (no === 100) name = "金の靴下";
    if (no === 200) name = "記念の虹色靴下";
    // 履き口はスッとしてる(帯なし)方が多い形(2026-12-18)。
    // 集めたNo.1〜3と特別なNo.50・100・200は今までの履き口ありのまま。
    // それ以外は5の倍数だけ履き口ありで、残り157足は帯なしのすーっとした形。
    var sleek = no > 3 && no !== 50 && no !== 100 && no !== 200 && no % 5 !== 0;
    return { no: no, name: name, base: c[1], deep: c[2], pattern: p, charm: ch, initial: initial, phrase: phrase, moko: moko, unusual: unusual, colorIndex: ci, sleek: sleek };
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

  // 筆記体字形: Parisienne(スクリプト体)の輪郭パスで Coco / Moko。
  // 端末フォントに依存せず、どこでも同じ細い刺繍文字になる。足首あたりに控えめに。
  var INITIAL_GLYPHS = {
    C: { t: "translate(34.75 59.11) scale(0.00629 -0.00629)", d: "M640 689Q641 687 655 676Q669 664 694 650Q720 636 757 625Q794 614 841 614Q920 614 990 644Q1060 674 1120 723Q1179 772 1226 835Q1274 898 1307 964Q1340 1030 1358 1094Q1376 1158 1376 1209Q1376 1270 1358 1315Q1340 1360 1310 1389Q1279 1418 1238 1432Q1196 1446 1148 1446Q1053 1446 960 1412Q866 1379 778 1321Q690 1263 609 1184Q528 1106 458 1016Q388 926 331 828Q274 731 234 635Q193 539 171 448Q149 358 149 282Q149 194 174 116Q200 38 251 -20Q302 -78 378 -112Q455 -145 557 -145Q648 -145 746 -117Q844 -89 942 -27Q1039 35 1134 134Q1229 232 1316 373L1352 345Q1258 192 1156 88Q1054 -16 952 -80Q850 -143 751 -170Q652 -198 563 -198Q435 -198 337 -152Q239 -107 173 -33Q107 41 74 136Q40 230 40 328Q40 412 64 507Q87 602 130 700Q173 798 234 896Q294 994 368 1084Q443 1173 530 1250Q617 1327 712 1384Q808 1440 910 1472Q1011 1505 1116 1505Q1182 1505 1242 1486Q1303 1468 1349 1428Q1395 1388 1422 1326Q1449 1263 1449 1175Q1449 1116 1431 1047Q1413 978 1378 908Q1344 839 1294 774Q1245 709 1182 660Q1120 610 1044 580Q969 550 884 550Q793 550 726 580Q658 611 610 656L640 689Z M1880 272Q1884 271 1888 271Q1892 271 1897 271Q1925 271 1948 276Q1971 282 1990 294Q2010 306 2028 326Q2046 345 2063 373L2099 345Q2051 277 2000 250Q1949 223 1892 223Q1871 223 1855 227Q1812 155 1763 104Q1714 54 1663 22Q1612 -10 1562 -24Q1512 -39 1469 -39Q1425 -39 1388 -24Q1350 -8 1323 21Q1296 50 1281 90Q1266 130 1266 180Q1266 230 1282 282Q1298 334 1326 385Q1353 436 1390 484Q1427 531 1470 572Q1513 613 1559 646Q1605 679 1651 700L1683 658Q1630 620 1576 562Q1521 504 1476 435Q1432 366 1404 292Q1375 217 1375 147Q1375 84 1403 50Q1431 15 1488 15Q1532 15 1575 33Q1618 51 1659 82Q1700 113 1738 156Q1776 198 1810 246Q1781 263 1759 292Q1737 320 1722 356Q1707 393 1700 435Q1692 477 1692 521Q1692 565 1703 604Q1714 643 1734 672Q1753 702 1779 719Q1805 736 1836 736Q1864 736 1886 722Q1908 707 1923 682Q1938 656 1946 621Q1954 586 1954 546Q1954 516 1949 480Q1944 444 1934 408Q1925 371 1912 336Q1898 300 1880 272ZM1744 521Q1744 492 1749 458Q1754 424 1765 392Q1776 360 1793 332Q1810 305 1835 289Q1853 324 1866 360Q1878 397 1886 431Q1895 465 1898 494Q1902 524 1902 546Q1902 576 1897 601Q1892 626 1884 644Q1875 663 1862 674Q1850 684 1835 684Q1815 684 1798 670Q1781 657 1769 634Q1757 612 1750 582Q1744 553 1744 521Z M2627 607Q2633 623 2633 641Q2633 673 2608 692Q2582 710 2527 710Q2482 710 2436 690Q2391 671 2349 637Q2307 603 2270 556Q2234 509 2208 454Q2181 399 2166 338Q2150 276 2150 214Q2150 164 2161 129Q2172 94 2192 72Q2212 50 2240 40Q2268 31 2303 31Q2372 31 2437 62Q2502 93 2560 142Q2619 192 2668 253Q2718 314 2756 373L2793 345Q2739 254 2678 186Q2617 117 2553 71Q2489 25 2423 2Q2357 -21 2294 -21Q2244 -21 2198 -6Q2153 9 2118 40Q2084 70 2064 118Q2043 166 2043 232Q2043 310 2066 380Q2088 449 2126 508Q2163 567 2212 614Q2261 662 2314 695Q2368 728 2422 746Q2477 763 2525 763Q2574 763 2605 750Q2636 736 2654 717Q2672 698 2678 677Q2685 656 2685 641Q2685 617 2678 590Q2671 563 2658 540Q2646 518 2628 503Q2609 488 2587 488Q2565 488 2549 502Q2533 517 2533 539Q2533 540 2534 551Q2536 562 2544 574Q2552 587 2568 597Q2585 607 2615 607H2627Z M3320 272Q3324 271 3328 271Q3332 271 3337 271Q3365 271 3388 276Q3411 282 3430 294Q3450 306 3468 326Q3486 345 3503 373L3539 345Q3491 277 3440 250Q3389 223 3332 223Q3311 223 3295 227Q3252 155 3203 104Q3154 54 3103 22Q3052 -10 3002 -24Q2952 -39 2909 -39Q2865 -39 2828 -24Q2790 -8 2763 21Q2736 50 2721 90Q2706 130 2706 180Q2706 230 2722 282Q2738 334 2766 385Q2793 436 2830 484Q2867 531 2910 572Q2953 613 2999 646Q3045 679 3091 700L3123 658Q3070 620 3016 562Q2961 504 2916 435Q2872 366 2844 292Q2815 217 2815 147Q2815 84 2843 50Q2871 15 2928 15Q2972 15 3015 33Q3058 51 3099 82Q3140 113 3178 156Q3216 198 3250 246Q3221 263 3199 292Q3177 320 3162 356Q3147 393 3140 435Q3132 477 3132 521Q3132 565 3143 604Q3154 643 3174 672Q3193 702 3219 719Q3245 736 3276 736Q3304 736 3326 722Q3348 707 3363 682Q3378 656 3386 621Q3394 586 3394 546Q3394 516 3389 480Q3384 444 3374 408Q3365 371 3352 336Q3338 300 3320 272ZM3184 521Q3184 492 3189 458Q3194 424 3205 392Q3216 360 3233 332Q3250 305 3275 289Q3293 324 3306 360Q3318 397 3326 431Q3335 465 3338 494Q3342 524 3342 546Q3342 576 3337 601Q3332 626 3324 644Q3315 663 3302 674Q3290 684 3275 684Q3255 684 3238 670Q3221 657 3209 634Q3197 612 3190 582Q3184 553 3184 521Z" },
    M: { t: "translate(34.39 57.64) scale(0.00485 -0.00485)", d: "M2645 -345Q2642 -347 2618 -359Q2594 -371 2555 -385Q2516 -399 2466 -410Q2416 -422 2362 -422Q2274 -422 2204 -391Q2134 -360 2086 -304Q2037 -247 2011 -168Q1985 -88 1985 9Q1985 102 2008 214Q2031 325 2068 443Q2105 561 2152 679Q2198 797 2246 904Q2293 1010 2336 1098Q2379 1187 2410 1246Q2354 1182 2282 1098Q2210 1015 2128 916Q2047 816 1959 704Q1871 591 1782 470Q1692 348 1604 220Q1516 93 1436 -36L1388 -20Q1403 143 1438 304Q1472 464 1516 612Q1559 761 1608 892Q1656 1022 1700 1125Q1633 1033 1566 926Q1500 818 1432 704Q1364 591 1292 476Q1220 362 1142 256Q1064 151 978 60Q891 -32 794 -100Q696 -167 586 -206Q475 -245 349 -245Q252 -245 173 -216Q94 -187 38 -136Q-19 -86 -50 -18Q-80 50 -80 129Q-80 206 -56 268Q-31 331 10 380Q51 428 106 464Q160 499 220 522Q280 545 342 556Q403 567 459 567Q575 567 681 540Q787 512 885 442L850 403Q849 404 824 422Q799 439 752 460Q705 481 636 498Q566 515 477 515Q391 515 310 492Q230 469 168 422Q107 376 70 306Q33 235 33 140Q33 72 60 14Q86 -44 133 -86Q180 -129 246 -153Q312 -177 392 -177Q512 -177 622 -126Q732 -75 834 12Q936 99 1030 215Q1125 331 1212 460Q1300 589 1382 725Q1464 861 1541 988Q1618 1114 1691 1224Q1764 1335 1834 1415L1879 1388Q1835 1254 1803 1152Q1771 1051 1748 974Q1724 897 1708 841Q1691 785 1679 741Q1667 697 1658 662Q1648 626 1638 591Q1629 556 1617 517Q1605 478 1588 426Q1571 375 1548 308Q1525 240 1492 148Q1576 275 1664 398Q1753 521 1841 636Q1929 751 2014 856Q2098 961 2174 1051Q2249 1141 2312 1214Q2376 1288 2423 1340Q2470 1392 2496 1421Q2523 1450 2524 1451L2566 1420Q2507 1274 2449 1128Q2391 981 2338 842Q2284 703 2238 574Q2192 445 2158 332Q2124 220 2104 128Q2085 35 2085 -31Q2085 -109 2104 -172Q2122 -235 2157 -279Q2192 -323 2244 -346Q2295 -370 2360 -370Q2409 -370 2456 -359Q2502 -348 2538 -335Q2574 -322 2596 -311Q2618 -300 2619 -300Z M3039 272Q3043 271 3047 271Q3051 271 3056 271Q3084 271 3107 276Q3130 282 3150 294Q3169 306 3187 326Q3205 345 3222 373L3258 345Q3210 277 3159 250Q3108 223 3051 223Q3030 223 3014 227Q2971 155 2922 104Q2873 54 2822 22Q2771 -10 2721 -24Q2671 -39 2628 -39Q2584 -39 2546 -24Q2509 -8 2482 21Q2455 50 2440 90Q2425 130 2425 180Q2425 230 2441 282Q2457 334 2484 385Q2512 436 2549 484Q2586 531 2629 572Q2672 613 2718 646Q2764 679 2810 700L2842 658Q2789 620 2734 562Q2680 504 2636 435Q2591 366 2562 292Q2534 217 2534 147Q2534 84 2562 50Q2590 15 2647 15Q2691 15 2734 33Q2777 51 2818 82Q2859 113 2897 156Q2935 198 2969 246Q2940 263 2918 292Q2896 320 2881 356Q2866 393 2858 435Q2851 477 2851 521Q2851 565 2862 604Q2873 643 2892 672Q2912 702 2938 719Q2964 736 2995 736Q3023 736 3045 722Q3067 707 3082 682Q3097 656 3105 621Q3113 586 3113 546Q3113 516 3108 480Q3103 444 3094 408Q3084 371 3070 336Q3057 300 3039 272ZM2903 521Q2903 492 2908 458Q2913 424 2924 392Q2935 360 2952 332Q2969 305 2994 289Q3012 324 3024 360Q3037 397 3046 431Q3054 465 3058 494Q3061 524 3061 546Q3061 576 3056 601Q3051 626 3042 644Q3034 663 3022 674Q3009 684 2994 684Q2974 684 2957 670Q2940 657 2928 634Q2916 612 2910 582Q2903 553 2903 521Z M3342 351Q3394 423 3452 490Q3511 556 3571 608Q3631 659 3692 690Q3753 721 3811 721Q3847 721 3870 710Q3893 699 3906 682Q3920 665 3926 644Q3931 622 3931 601Q3931 571 3920 536Q3908 501 3884 466Q3861 430 3825 398Q3789 365 3739 339Q3750 313 3750 276Q3750 253 3744 230Q3738 206 3731 183Q3724 160 3718 136Q3712 113 3712 89Q3712 77 3714 66Q3715 55 3720 46Q3724 37 3734 32Q3743 26 3760 26Q3780 26 3806 42Q3832 59 3861 86Q3890 113 3920 148Q3951 184 3980 223Q4009 262 4036 300Q4063 339 4085 373L4122 345Q4071 269 4022 200Q3974 131 3926 79Q3877 27 3827 -4Q3777 -35 3724 -35Q3703 -35 3680 -29Q3658 -23 3640 -10Q3621 4 3609 26Q3597 48 3597 80Q3597 118 3616 169Q3633 217 3641 250Q3649 282 3650 304Q3629 299 3606 295Q3582 291 3561 291Q3550 291 3537 294Q3524 296 3513 302Q3502 308 3494 318Q3487 327 3487 342Q3487 357 3496 370Q3506 384 3522 394Q3539 405 3562 411Q3585 417 3613 417Q3665 417 3702 389Q3738 417 3762 450Q3785 483 3798 514Q3811 545 3816 570Q3821 594 3821 606Q3821 639 3809 652Q3797 664 3780 664Q3748 664 3708 643Q3669 622 3626 586Q3584 550 3540 503Q3495 456 3452 404Q3410 352 3370 299Q3331 246 3298 199Q3268 149 3244 106Q3221 63 3205 32Q3189 1 3180 -15Q3171 -31 3170 -26L3071 0Q3189 269 3310 538Q3431 807 3565 1082Q3585 1122 3610 1170Q3636 1217 3666 1264Q3695 1312 3728 1357Q3762 1402 3798 1436Q3833 1471 3870 1492Q3907 1512 3944 1512Q3983 1512 4008 1490Q4032 1468 4032 1420Q4032 1354 3996 1260Q3961 1165 3891 1059Q3821 953 3716 844Q3612 736 3473 643ZM3517 739Q3638 833 3726 932Q3813 1032 3870 1124Q3926 1216 3952 1294Q3979 1373 3979 1426Q3979 1441 3971 1450Q3963 1459 3946 1459Q3909 1459 3870 1422Q3831 1386 3782 1302Q3732 1218 3668 1080Q3604 942 3517 739ZM3645 349Q3640 360 3628 368Q3617 377 3603 377Q3574 377 3552 365Q3530 353 3530 342Q3530 334 3540 332Q3549 329 3557 329Q3583 329 3605 335Q3627 341 3645 349Z M4649 272Q4653 271 4657 271Q4661 271 4666 271Q4694 271 4717 276Q4740 282 4760 294Q4779 306 4797 326Q4815 345 4832 373L4868 345Q4820 277 4769 250Q4718 223 4661 223Q4640 223 4624 227Q4581 155 4532 104Q4483 54 4432 22Q4381 -10 4331 -24Q4281 -39 4238 -39Q4194 -39 4156 -24Q4119 -8 4092 21Q4065 50 4050 90Q4035 130 4035 180Q4035 230 4051 282Q4067 334 4094 385Q4122 436 4159 484Q4196 531 4239 572Q4282 613 4328 646Q4374 679 4420 700L4452 658Q4399 620 4344 562Q4290 504 4246 435Q4201 366 4172 292Q4144 217 4144 147Q4144 84 4172 50Q4200 15 4257 15Q4301 15 4344 33Q4387 51 4428 82Q4469 113 4507 156Q4545 198 4579 246Q4550 263 4528 292Q4506 320 4491 356Q4476 393 4468 435Q4461 477 4461 521Q4461 565 4472 604Q4483 643 4502 672Q4522 702 4548 719Q4574 736 4605 736Q4633 736 4655 722Q4677 707 4692 682Q4707 656 4715 621Q4723 586 4723 546Q4723 516 4718 480Q4713 444 4704 408Q4694 371 4680 336Q4667 300 4649 272ZM4513 521Q4513 492 4518 458Q4523 424 4534 392Q4545 360 4562 332Q4579 305 4604 289Q4622 324 4634 360Q4647 397 4656 431Q4664 465 4668 494Q4671 524 4671 546Q4671 576 4666 601Q4661 626 4652 644Q4644 663 4632 674Q4619 684 4604 684Q4584 684 4567 670Q4550 657 4538 634Q4526 612 4520 582Q4513 553 4513 521Z" }
  };
  function initialSVG(letter, ink, shadow) {
    var gl = INITIAL_GLYPHS[letter];
    // 刺繍らしい控えめな影を下にずらして重ね、少しだけ傾ける
    return '<g transform="rotate(-3 46 55)">' +
      '<g transform="translate(.3 .35)"><g transform="' + gl.t + '"><path d="' + gl.d + '" fill="' + shadow + '" opacity=".18"/></g></g>' +
      '<g transform="' + gl.t + '"><path d="' + gl.d + '" fill="' + ink + '"/></g></g>';
  }

  function phraseSVG(phrase, ink, sleek) {
    // Tabio風: 無地に手書き風の英語刺繍。少し傾けて、影で刺繍らしく。
    // 帯なしの形では上の余白が空きすぎないよう少し上げる。
    var lines = phrase[2], y0 = (sleek ? 40 : 46) - (lines.length - 1) * 5;
    var texts = lines.map(function (line, i) {
      var fit = line.length > 6 ? ' textLength="24" lengthAdjust="spacingAndGlyphs"' : "";
      return '<text x="46" y="' + (y0 + i * 10) + '" text-anchor="middle" font-size="7.4" font-weight="700" letter-spacing=".2"' + fit + '>' + line + '</text>';
    }).join("");
    return '<g transform="rotate(-4 46 44)" font-family="\'Segoe Print\',\'Bradley Hand\',\'Comic Sans MS\',cursive">' +
      '<g transform="translate(.35 .4)" fill="#2E2A26" opacity=".22">' + texts + '</g>' +
      '<g fill="' + ink + '">' + texts + '</g></g>';
  }

  function miniMokoSVG(x, y, flip) {
    // いつものモコ: 丸いピンクおさかな、点目2つ+小さい笑顔+ピンクほっぺ、白水玉、淡ピンクベレー帽
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (flip ? -0.62 : 0.62) + ',0.62)">' +
      '<path d="M8 0 L17 -6 Q19 0 17 6Z" fill="#F4A9BE" stroke="#C96F88" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<ellipse cx="0" cy="0" rx="11" ry="9.5" fill="#F7B8C8" stroke="#C96F88" stroke-width="1.4"/>' +
      '<circle cx="-6" cy="4.5" r="1.5" fill="#FFF9EE"/><circle cx="3" cy="6" r="1.2" fill="#FFF9EE"/><circle cx="6.5" cy="-4" r="1.1" fill="#FFF9EE"/>' +
      '<ellipse cx="-2" cy="-8.6" rx="7" ry="3" fill="#F6D3DA" stroke="#C96F88" stroke-width="1.1" transform="rotate(-10 -2 -8.6)"/>' +
      '<circle cx="4.6" cy="-9.6" r="1.7" fill="#E58CA4"/>' +
      '<circle cx="-4.6" cy="-1.4" r="1.25" fill="#4A3B32"/><circle cx="1.8" cy="-1.4" r="1.25" fill="#4A3B32"/>' +
      '<path d="M-2.6 1.6 Q-1.4 3 -.2 1.6" fill="none" stroke="#4A3B32" stroke-width="1.1" stroke-linecap="round"/>' +
      '<ellipse cx="-7.4" cy="1.8" rx="2.1" ry="1.3" fill="#F28BA8" opacity=".75"/><ellipse cx="4.8" cy="1.8" rx="2.1" ry="1.3" fill="#F28BA8" opacity=".75"/></g>';
  }

  function mokoPatternSVG(sleek) {
    // 帯なしの形では上までモコが並ぶよう、1段目を上げる。
    var out = "", rows = sleek
      ? [[20, [47, 63]], [36, [39, 55, 71]], [52, [47, 63, 79]], [68, [39, 55, 71]], [84, [47, 63]], [97, [55, 71]]]
      : [[29, [39, 55]], [45, [47, 63]], [61, [39, 55, 71]], [77, [47, 63, 79]], [93, [55, 71]]];
    rows.forEach(function (row, r) {
      row[1].forEach(function (x, i) { out += miniMokoSVG(x, row[0], (r + i) % 2 === 1); });
    });
    return out;
  }


  function unusualDefs(kind, uid) {
    var d = "";
    if (kind === 2) d = '<linearGradient id="uu' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E4A6B"/><stop offset=".38" stop-color="#8E7BA8"/><stop offset=".68" stop-color="#E8A0A8"/><stop offset="1" stop-color="#F2C894"/></linearGradient>';
    if (kind === 3) d = '<linearGradient id="uu' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232C47"/><stop offset="1" stop-color="#46536E"/></linearGradient>';
    if (kind === 6) d = '<pattern id="uu' + uid + '" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#939B78"/><rect width="7" height="7" fill="#FFF9EE" opacity=".55"/><rect x="7" y="7" width="7" height="7" fill="#FFF9EE" opacity=".55"/></pattern>';
    if (kind === 8) d = '<radialGradient id="uu' + uid + '" cx=".82" cy=".86" r=".55"><stop offset="0" stop-color="#E87A90" stop-opacity=".85"/><stop offset=".55" stop-color="#E8A0A8" stop-opacity=".45"/><stop offset="1" stop-color="#E8A0A8" stop-opacity="0"/></radialGradient><radialGradient id="uv' + uid + '" cx=".3" cy=".12" r=".45"><stop offset="0" stop-color="#87A3BC" stop-opacity=".55"/><stop offset="1" stop-color="#87A3BC" stop-opacity="0"/></radialGradient>';
    if (kind === 11) d = '<linearGradient id="uu' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#87A3BC"/><stop offset="1" stop-color="#46617E"/></linearGradient>';
    return d;
  }

  function unusualSVG(kind, uid, body) {
    var out = "";
    if (kind === 1) {
      // 左右非対称ペア: 小さい2足を並べる(右は反転)
      var mini = function (tx, flip, c1, c2, id) {
        return '<clipPath id="up' + uid + id + '"><path d="' + body + '"/></clipPath>' +
          '<g transform="translate(' + tx + ' 16) scale(' + (flip ? -0.74 : 0.74) + ' 0.74)">' +
          '<path d="' + body + '" fill="' + c1 + '"/>' +
          '<g clip-path="url(#up' + uid + id + ')"><polygon points="20,86 100,38 100,120 20,120" fill="' + c2 + '"/>' +
          '<path d="M20 86 L100 38" stroke="#E87A90" stroke-width="2.4"/></g>' +
          '<path d="' + body + '" fill="none" stroke="#7A6655" stroke-width="3" stroke-linejoin="round"/></g>';
      };
      return mini(-14, false, "#46536E", "#DBC7A8", "a") + mini(114, true, "#DBC7A8", "#46536E", "b");
    }
    if (kind === 2) {
      out = '<rect x="20" y="0" width="80" height="120" fill="url(#uu' + uid + ')"/>' +
        '<circle cx="68" cy="88" r="11" fill="#FFF3D6" opacity=".92"/>' +
        '<path d="M28 94 h58 M28 99 h58" stroke="#ffffff" stroke-width="1.6" opacity=".55"/>';
    } else if (kind === 3) {
      var stars = [[38,18],[48,30],[56,16],[42,48],[54,58],[36,70],[50,82],[44,96],[58,44],[34,34],[60,72],[40,60]];
      out = '<rect x="20" y="0" width="80" height="120" fill="url(#uu' + uid + ')"/>' +
        stars.map(function (pt) { return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="1.1" fill="#FFFAE6"/>'; }).join("") +
        '<path d="M38 42 L66 28" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/><path d="M38 45 L60 34" stroke="#ffffff" stroke-width="1" opacity=".6" stroke-linecap="round"/>' +
        '<circle cx="67" cy="27" r="2.2" fill="#FFF3C9"/>' +
        '<circle cx="54" cy="20" r="5" fill="#FFF6DC"/><circle cx="51" cy="18" r="4.6" fill="#2B3650"/>' +
        '<path d="M44 74 h6 M47 71 v6 M56 90 h6 M59 87 v6" stroke="#FFF3C9" stroke-width="1.2"/>';
    } else if (kind === 4) {
      var cols = ["#5B7A96", "#A9C3D4", "#FFF9EE", "#6E8CA8", "#DCEBF2"];
      for (var i = 0; i < 9; i++) {
        var y0 = 14 + i * 12, pts = "";
        for (var x = 24; x <= 96; x += 6) pts += x + "," + (y0 + 4 * Math.sin((x + i * 14) / 16)).toFixed(1) + " ";
        out += '<polyline points="' + pts + '" fill="none" stroke="' + cols[i % cols.length] + '" stroke-width="' + (i % 2 ? 2.4 : 3.6) + '" opacity=".9"/>';
      }
    } else if (kind === 5) {
      out = '<polygon points="33,9 61,9 47,42" fill="#DBC7A8"/>' +
        '<circle cx="62" cy="46" r="13" fill="#E0B6C7"/>' +
        '<rect x="31" y="58" width="26" height="28" fill="#87A3BC"/>' +
        '<polygon points="57,68 88,88 57,104" fill="#939B78"/>' +
        '<circle cx="40" cy="98" r="10" fill="#FFF9EE"/>' +
        '<path d="M31 50 h34" stroke="#E3B341" stroke-width="1.8"/>';
    } else if (kind === 6) {
      out = '<rect x="20" y="0" width="80" height="120" fill="url(#uu' + uid + ')"/>' +
        '<polygon points="20,0 96,0 40,76 40,120 20,120" fill="#939B78"/>' +
        '<path d="M96 0 L40 76 L40 120" fill="none" stroke="#FFF9EE" stroke-width="1.8"/>';
    } else if (kind === 7) {
      out = '<ellipse cx="34" cy="102" rx="24" ry="26" fill="#B57E97"/>' +
        '<path d="M34 76 a26 26 0 0 1 22 30" fill="none" stroke="#FFF9EE" stroke-width="1.8"/>' +
        '<path d="M33 20 h28 M33 26 h28" stroke="#ffffff" stroke-width="1.6" opacity=".75"/>';
    } else if (kind === 8) {
      out = '<rect x="20" y="0" width="80" height="120" fill="url(#uu' + uid + ')"/><rect x="20" y="0" width="80" height="120" fill="url(#uv' + uid + ')"/>';
    } else if (kind === 9) {
      var lineCols = ["#FFF9EE", "#E3B341", "#F3CBD3", "#FFF9EE"];
      for (var j = 0; j < 4; j++) {
        var x0 = 38 + j * 7;
        out += '<path d="M' + x0 + ' 8 C ' + (x0 + 16) + ' 34, ' + (x0 - 8) + ' 58, ' + (x0 + 14) + ' 82 C ' + (x0 + 24) + ' 92, ' + (x0 + 30) + ' 96, ' + (x0 + 38) + ' 100" fill="none" stroke="' + lineCols[j] + '" stroke-width="' + (j % 2 ? 1.5 : 2.2) + '" opacity=".92"/>';
      }
    } else if (kind === 10) {
      out = '<path d="M28 24 h44 M28 40 h44 M28 56 h44 M28 72 h52 M28 88 h58" stroke="#ffffff" stroke-width="1.6" opacity=".5"/>' +
        '<g transform="translate(-89 -111) scale(2.6)">' + miniMokoSVG(52, 68, false) + '</g>';
    } else if (kind === 11) {
      out = '<rect x="20" y="0" width="80" height="120" fill="url(#uu' + uid + ')"/>';
      for (var r = 0; r < 6; r++) {
        for (var k = 0; k < 3; k++) {
          var fx = 40 + k * 17 + (r % 2) * 7, fy = 20 + r * 15, flip = r % 2 === 1;
          var fill = (r + k) % 3 ? "#FFF9EE" : "#F3CBD3";
          out += '<g transform="translate(' + fx + ',' + fy + ') scale(' + (flip ? -0.62 : 0.62) + ',0.62)">' +
            '<path d="M6 0 L13 -5 L13 5Z" fill="' + fill + '"/><ellipse cx="0" cy="0" rx="8" ry="5.6" fill="' + fill + '"/>' +
            '<circle cx="-3.6" cy="-1" r="1.1" fill="#46617E"/></g>';
        }
      }
      out += '<circle cx="38" cy="34" r="2" fill="none" stroke="#ffffff" opacity=".6"/><circle cx="58" cy="62" r="2.6" fill="none" stroke="#ffffff" opacity=".6"/><circle cx="44" cy="92" r="2" fill="none" stroke="#ffffff" opacity=".6"/>';
    } else if (kind === 12) {
      out = '<g transform="rotate(-16 50 58)" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" fill="#5B4A7A">' +
        '<text x="30" y="34" font-size="17">Coco</text><text x="26" y="60" font-size="17">Moko</text><text x="30" y="86" font-size="17">Coco</text></g>';
    }
    return out;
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
    // 大半は履き口(上の帯)を作らず、筒がそのまま真っ直ぐ続くすーっとした形
    var sleek = s.sleek;
    var body = sleek
      ? "M33 9 h26 q2 0 2 2 v45 q0 9 8 15 l13 8 q8 5 5.5 13 q-2.5 9 -14 9 H48 q-17 0 -17 -17 V11 q0-2 2-2 Z"
      : "M31 16 h30 v40 q0 9 8 15 l13 8 q8 5 5.5 13 q-2.5 9 -14 9 H48 q-17 0 -17 -17 Z";
    var outline = owned ? "#7A6655" : "#A08B6E";
    return '<svg viewBox="0 0 100 120" role="img" aria-label="No.' + no + ' ' + (owned ? s.name : "まだの靴下") + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><clipPath id="sc' + uid + '"><path d="' + body + '"/></clipPath>' + patternSVG(s.pattern, uid, deep) + grad + (owned && s.unusual ? unusualDefs(s.unusual, uid) : "") + '</defs>' +
      '<ellipse cx="52" cy="108" rx="30" ry="5" fill="#4A3B32" opacity=".10"/>' +
      (owned && s.unusual === 1 ? "" : '<path d="' + body + '" fill="' + base + '"/>') +
      (owned && s.unusual && s.unusual !== 1 ? '<g clip-path="url(#sc' + uid + ')">' + unusualSVG(s.unusual, uid, body) + '<rect x="20" y="6" width="80" height="102" fill="url(#sg' + uid + ')"/></g>' : owned && s.unusual === 1 ? unusualSVG(1, uid, body) : owned ? '<g clip-path="url(#sc' + uid + ')"><rect x="20" y="' + (sleek ? 6 : 12) + '" width="80" height="' + (sleek ? 102 : 96) + '" fill="url(#sp' + uid + ')"/>' +
        (s.moko ? mokoPatternSVG(sleek) : "") +
        (s.initial || s.phrase || s.moko ? "" :
        // かかと・つま先の切り替え(現代風カラーブロック)。無地イニシャル・英語文字・モコいっぱいは付けない
        '<path d="M31 84 q9 9 21 8 l-3 9 H48 q-17 0 -17 -17Z" fill="' + deep + '" opacity=".50"/>' +
        '<path d="M69 71 l13 8 q8 5 5.5 13 q-2 7 -11 8.5 q2 -15 -7.5 -29.5Z" fill="#FFF9EE" opacity=".85"/>') +
        '<rect x="20" y="' + (sleek ? 6 : 12) + '" width="80" height="' + (sleek ? 102 : 96) + '" fill="url(#sg' + uid + ')"/>' +
        (s.initial ? "" :
        // リブ編み風の細い縦ライン。無地イニシャルは付けない。帯なしは上から通す
        (sleek
          ? '<path d="M38 14 v68 M46 14 v72 M54 14 v62" stroke="#ffffff" stroke-width="1.6" opacity=".28" fill="none"/>'
          : '<path d="M38 24 v58 M46 24 v62 M54 24 v52" stroke="#ffffff" stroke-width="1.6" opacity=".28" fill="none"/>')) +
        '</g>' : "") +
      (owned && s.unusual === 1 ? "" : '<path d="' + body + '" fill="none" stroke="' + outline + '" stroke-width="2.2" stroke-linejoin="round"/>') +
      // 履き口: リブ + 細い2本ライン。帯なしの形は履き口自体を作らない
      (sleek ? "" :
      '<rect x="28" y="7" width="36" height="15" rx="6" fill="' + (owned ? "#FFFBF2" : "#E9DEC9") + '" stroke="' + outline + '" stroke-width="2.2"/>' +
      '<path d="M35 9 v11 M42 9 v11 M49 9 v11 M56 9 v11" stroke="' + deep + '" stroke-width="1.7" opacity=".45"/>' +
      '<path d="M29.5 18.5 h33" stroke="' + deep + '" stroke-width="2" opacity=".75"/>' +
      '<path d="M29.5 21.5 h33" stroke="' + deep + '" stroke-width="1.1" opacity=".45"/>') +
      (owned
        ? (s.unusual ? "" : s.initial
          // 無地+筆記体: ワッペンなし、Coco / Moko の刺繍文字だけ
          ? initialSVG(s.initial,
              [1, 4, 5, 8].indexOf(s.colorIndex) >= 0 ? deep : "#F8F0DE",
              [1, 4, 5, 8].indexOf(s.colorIndex) >= 0 ? "#FFFFFF" : "#2E2A26")
          : s.phrase
            // 無地+英語文字刺繍: 濃い色は金・生成り、淡い色は濃い文字
            ? phraseSVG(s.phrase, [0, 3, 7, 9].indexOf(s.colorIndex) >= 0 ? "#E3B341" : s.colorIndex === 6 ? "#FFF3D6" : deep, sleek)
            : s.moko
              ? "" // モコいっぱい柄そのものが飾り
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

  /* クリスマス限定靴下(2026-12-23、ゆ〜希望「くつした図鑑も明日と明後日は
     クリスマス仕様の靴下にできる？ クリスマス限定で」)。
     No.1〜200の順番・1日1足は変えず、別枠のボーナスとして足す。
     12/24に開くとイブ限定、12/25に開くとクリスマス限定がもらえる。
     もらった限定靴下は26日以降も図鑑に残る(もらえるのは24・25日だけ)。
     2足は色・柄・飾りの全部が違う(連続日の約束どおり)。 */
  var XMAS_SOCKS = {
    eve:  { kind: "eve",  date: "2026-12-24", label: "12/24 クリスマスイブ限定",
            name: "イブ限定・ツリーガーランド" },
    xmas: { kind: "xmas", date: "2026-12-25", label: "12/25 クリスマス限定",
            name: "クリスマス限定・雪とプレゼント" }
  };

  function xmasSVG(kind, uid, owned) {
    var eve = kind === "eve";
    // イブ: くすみグリーン＋シャンパンゴールドのビーズガーランド＋淡ピンクのリボンとパール
    // クリスマス: ベリー＋白い雪の結晶＋プレゼントと金の星
    var base = eve ? "#7FA38C" : "#C96F88";
    var deep = eve ? "#55755F" : "#9E4A63";
    if (!owned) { base = "#DDD2BE"; deep = "#B3A487"; }
    var body = "M33 9 h26 q2 0 2 2 v45 q0 9 8 15 l13 8 q8 5 5.5 13 q-2.5 9 -14 9 H48 q-17 0 -17 -17 V11 q0-2 2-2 Z";
    var deco = "";
    if (owned && eve) {
      deco =
        '<path d="M31 26q15 8 30 0M31 44q15 8 30 0M31 62q15 8 30 1" fill="none" stroke="#E8C87E" stroke-width="2" stroke-linecap="round" stroke-dasharray="0.1 5"/>' +
        '<circle cx="38" cy="34" r="3" fill="#F2C4CE"/><circle cx="52" cy="36" r="2.6" fill="#FFF6EC"/>' +
        '<circle cx="40" cy="53" r="2.6" fill="#FFF6EC"/><circle cx="54" cy="54" r="3" fill="#E8C87E"/>' +
        '<circle cx="44" cy="71" r="2.6" fill="#F2C4CE"/>' +
        '<g fill="#EFA9BC"><path d="M46 44l-7-4.5q-2.2 4.5 0 9zM46 44l7-4.5q2.2 4.5 0 9z"/><circle cx="46" cy="44" r="2" fill="#E87A90"/></g>' +
        '<path d="M46 12l1.8 3.8 4.2.6-3 3 .7 4.1-3.7-2-3.7 2 .7-4.1-3-3 4.2-.6z" fill="#E8C87E"/>' +
        '<path d="M31 84 q9 9 21 8 l-3 9 H48 q-17 0 -17 -17Z" fill="#55755F" opacity=".55"/>' +
        '<path d="M69 71 l13 8 q8 5 5.5 13 q-2 7 -11 8.5 q2 -15 -7.5 -29.5Z" fill="#FFF6EC" opacity=".9"/>';
    } else if (owned) {
      var flake = function (x, y, r) {
        var s = '<g stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity=".95">';
        for (var a = 0; a < 3; a++) {
          var rad = a * Math.PI / 3, dx = (r * Math.cos(rad)).toFixed(1), dy = (r * Math.sin(rad)).toFixed(1);
          s += '<path d="M' + (x - dx) + ' ' + (y - dy) + ' L' + (x + dx) + ' ' + (y + dy) + '"/>';
        }
        return s + '<circle cx="' + x + '" cy="' + y + '" r="1.4" fill="#FFFFFF" stroke="none"/></g>';
      };
      deco =
        flake(40, 24, 5) + flake(54, 38, 4) + flake(38, 52, 4.4) + flake(56, 62, 3.4) +
        '<circle cx="50" cy="20" r="1.6" fill="#FFFFFF"/><circle cx="36" cy="38" r="1.4" fill="#FFFFFF"/>' +
        '<circle cx="58" cy="50" r="1.5" fill="#FFFFFF"/><circle cx="44" cy="66" r="1.4" fill="#FFFFFF"/>' +
        // プレゼント(淡ピンクの箱＋金のリボン)
        '<rect x="36" y="76" width="20" height="15" rx="2.5" fill="#F2C4CE"/>' +
        '<rect x="34.5" y="72" width="23" height="5.5" rx="2.5" fill="#EFA9BC"/>' +
        '<rect x="44.4" y="72" width="3.2" height="19" fill="#E8C87E"/>' +
        '<g fill="#E8C87E"><path d="M46 72l-6-5q-1.8 4 .8 6.8zM46 72l6-5q1.8 4-.8 6.8z"/><circle cx="46" cy="72" r="1.9"/></g>' +
        '<path d="M69 71 l13 8 q8 5 5.5 13 q-2 7 -11 8.5 q2 -15 -7.5 -29.5Z" fill="#FFF6EC" opacity=".9"/>';
    }
    return '<svg viewBox="0 0 100 120" role="img" aria-label="' +
      (owned ? XMAS_SOCKS[kind].name : "クリスマス限定の靴下") + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><clipPath id="xc' + uid + '"><path d="' + body + '"/></clipPath>' +
      '<linearGradient id="xg' + uid + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".38"/><stop offset=".45" stop-color="#ffffff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="' + deep + '" stop-opacity=".28"/></linearGradient></defs>' +
      '<ellipse cx="52" cy="108" rx="30" ry="5" fill="#4A3B32" opacity=".10"/>' +
      '<path d="' + body + '" fill="' + base + '"/>' +
      '<g clip-path="url(#xc' + uid + ')">' + deco +
      '<rect x="20" y="6" width="80" height="102" fill="url(#xg' + uid + ')"/></g>' +
      '<path d="' + body + '" fill="none" stroke="' + (owned ? "#7A6655" : "#A08B6E") + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      (owned ? "" : '<text x="46" y="50" text-anchor="middle" font-size="22" font-weight="bold" fill="#A08B6E">?</text>') +
      '</svg>';
  }

  function jstTodayKey(now) {
    now = now || new Date();
    var jst = new Date(now.getTime() + (9 * 60 + now.getTimezoneOffset()) * 60000);
    return todayKey(jst);
  }

  // 24・25日に開いた時だけ、その日の限定靴下を渡す。見本(?xmas=preview)では渡さない。
  function grantXmas(storage, today, preview) {
    var owned = [];
    try { owned = JSON.parse(storage.getItem("cocoXmasSocks2026") || "[]"); } catch (e) { owned = []; }
    if (!Array.isArray(owned)) owned = [];
    var isNew = null;
    if (!preview) {
      ["eve", "xmas"].forEach(function (kind) {
        if (XMAS_SOCKS[kind].date === today && owned.indexOf(kind) < 0) {
          owned.push(kind); isNew = kind;
        }
      });
      if (isNew) storage.setItem("cocoXmasSocks2026", JSON.stringify(owned));
    }
    return { owned: owned, isNew: isNew, today: today };
  }


  /* お正月限定靴下(2026-12-25、ゆ〜希望「クリスマス終わったら
     お正月限定の靴下をお願いします」「1/1だけ限定靴下」)。
     2027-01-01(日本時間)に開いた時だけ別枠でもらえ、後は残る。
     No.1〜200とクリスマス限定は変えない。 */
  var NEWYEAR_SOCK = { kind: "newyear2027", date: "2027-01-01",
    label: "1/1 お正月限定", name: "お正月限定・ふわふわ羊" };

  function newYearSVG(uid, owned) {
    var base = owned ? "#FFF4E2" : "#DDD2BE";
    var deep = owned ? "#E7D3B2" : "#B3A487";
    var body = "M33 9 h26 q2 0 2 2 v45 q0 9 8 15 l13 8 q8 5 5.5 13 q-2.5 9 -14 9 H48 q-17 0 -17 -17 V11 q0-2 2-2 Z";
    var deco = "";
    if (owned) {
      deco =
        // 金の星(見本1: クリーム地に小さな金の星)
        '<g fill="#D9B45B">' +
        '<path d="M37 24l1.1 2.7 2.7 1.1-2.7 1.1L37 31.6l-1.1-2.7-2.7-1.1 2.7-1.1Z"/>' +
        '<path d="M56 20l.9 2.2 2.2.9-2.2.9L56 26.2l-.9-2.2-2.2-.9 2.2-.9Z"/>' +
        '<path d="M35 66l.9 2.2 2.2.9-2.2.9L35 72.2l-.9-2.2-2.2-.9 2.2-.9Z"/>' +
        '<path d="M57 72l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"/>' +
        '<circle cx="52" cy="31" r="1.1"/><circle cx="38" cy="76" r="1.1"/></g>' +
        // ふわふわ羊(雲みたいな白い体)
        '<g fill="#FFFFFF" stroke="#E3D2B4" stroke-width="1.4">' +
        '<circle cx="38" cy="48" r="7"/><circle cx="44" cy="43" r="7.5"/><circle cx="51" cy="43" r="7"/>' +
        '<circle cx="40" cy="54" r="7"/><circle cx="47" cy="53" r="7.5"/><circle cx="53" cy="52" r="6.5"/>' +
        '<circle cx="56" cy="41" r="5.5"/></g>' +
        // 黒い顔と耳
        '<ellipse cx="57" cy="44" rx="5.2" ry="4.4" fill="#33302E"/>' +
        '<ellipse cx="52.5" cy="41.5" rx="3" ry="1.8" fill="#33302E" transform="rotate(-24 52.5 41.5)"/>' +
        '<circle cx="58.5" cy="43" r="1" fill="#FFF6EC"/>' +
        // コーラルリボン
        '<g fill="#F08A6B" stroke="#D96F52" stroke-width="1">' +
        '<path d="M52 49l-6-3.4q-2.4 3.4 0 6.8Z"/><path d="M52 49l6-3.4q2.4 3.4 0 6.8Z"/>' +
        '<path d="M50.5 51l-2.2 5.4 3-1.4 1.6 2.8.8-6Z"/></g>' +
        '<circle cx="52" cy="49" r="2" fill="#E87A5C"/>' +
        // 黒い脚
        '<g stroke="#33302E" stroke-width="2.6" stroke-linecap="round">' +
        '<path d="M39 60v4M46 61v4M53 60v4"/></g>' +
        // コーラルのつま先
        '<path d="M69 71 l13 8 q8 5 5.5 13 q-2 7 -11 8.5 q2 -15 -7.5 -29.5Z" fill="#F08A6B" opacity=".92"/>';
    }
    return '<svg viewBox="0 0 100 120" role="img" aria-label="' +
      (owned ? NEWYEAR_SOCK.name : "お正月限定の靴下") + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><clipPath id="nyc' + uid + '"><path d="' + body + '"/></clipPath>' +
      '<linearGradient id="nyg' + uid + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".45" stop-color="#ffffff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="' + deep + '" stop-opacity=".30"/></linearGradient></defs>' +
      '<ellipse cx="52" cy="108" rx="30" ry="5" fill="#4A3B32" opacity=".10"/>' +
      '<path d="' + body + '" fill="' + base + '"/>' +
      '<g clip-path="url(#nyc' + uid + ')">' + deco +
      '<rect x="20" y="6" width="80" height="102" fill="url(#nyg' + uid + ')"/></g>' +
      '<path d="' + body + '" fill="none" stroke="' + (owned ? "#C9AE87" : "#A08B6E") + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      (owned ? "" : '<text x="46" y="50" text-anchor="middle" font-size="22" font-weight="bold" fill="#A08B6E">?</text>') +
      '</svg>';
  }

  // 2027-01-01(日本時間)に開いた時だけ渡す。見本(?newyear=preview)では渡さない。
  function grantNewYear(storage, today, preview) {
    var owned = storage.getItem("cocoNewYearSock2027") === "1";
    var isNew = false;
    if (!preview && !owned && today === NEWYEAR_SOCK.date) {
      owned = true; isNew = true;
      storage.setItem("cocoNewYearSock2027", "1");
    }
    return { owned: owned, isNew: isNew, today: today };
  }

  var api = { COLORS: COLORS, PATTERNS: PATTERNS, CHARMS: CHARMS, TOTAL: TOTAL, sockInfo: sockInfo, sockSVG: sockSVG, todayKey: todayKey, grant: grant, XMAS_SOCKS: XMAS_SOCKS, xmasSVG: xmasSVG, jstTodayKey: jstTodayKey, grantXmas: grantXmas, NEWYEAR_SOCK: NEWYEAR_SOCK, newYearSVG: newYearSVG, grantNewYear: grantNewYear };
  global.CocoSocks = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
