/* West Apadana — Experience page extras v3: Rubik's Cube (under the curve), Rip (before Peel), Infinite zoom (last, before the footer) */
(function () {
  if (typeof window === "undefined" || window.__waExp) return;
  window.__waExp = 1;
  var PREVIEW_ONLY = false; /* set false to show the new sections to every visitor */
  try { var qq = new URLSearchParams(location.search).get("exp"); if (qq === "1") sessionStorage.setItem("waExp", "1"); if (qq === "0") sessionStorage.removeItem("waExp"); } catch (e) {}
  var allowed = false; try { allowed = sessionStorage.getItem("waExp") === "1"; } catch (e) {}
  if (PREVIEW_ONLY && !allowed) return;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var DELA = '"Dela Gothic One WA","Dela Gothic One","Arial Black",sans-serif';
  var MONO = '"DM Mono",ui-monospace,monospace';
  var SANS = '"DM Sans",system-ui,sans-serif';
  var now = new Date(), mo = now.getMonth() + 1;
  var SEASON = mo === 12 || (mo === 1 && now.getDate() <= 6) || /holiday=1/.test(location.search);
  var REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PHONE = matchMedia("(max-width: 760px)").matches;
  var TOUCH = PHONE || matchMedia("(pointer: coarse)").matches; /* phones and tablets: the cube only takes touches inside its box, the rest scrolls */
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function fit(cv, cap) { var r = cv.getBoundingClientRect(), d = Math.min(DPR, cap || 2); cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d)); return { w: r.width, h: r.height, d: d }; }
  function pathKey() { return location.pathname.replace(/\/+$/, "") || "/"; }
  var CSS = [
    "#wx-zc{position:absolute;inset:0;z-index:2;background:#101010;touch-action:pan-y}",
    "#wx-zc canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#wx-bhl canvas,#wx-zoom canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#wx-bhl .dark{position:absolute;inset:0;z-index:5;background:#000;opacity:0;pointer-events:none}",
    "#wx-zh{position:relative}",
    "#wx-zoom{position:sticky;top:0;height:100vh;overflow:hidden;background:#101010}",
    ".wx-ui{position:absolute;z-index:3;display:flex;gap:8px}",
    ".wx-ui button{font:500 11px/1 " + MONO + ";letter-spacing:.18em;text-transform:uppercase;color:#F2EDE4;background:rgba(16,16,16,.62);border:1px solid rgba(242,237,228,.28);border-radius:999px;padding:12px 16px;cursor:pointer;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}",
    ".wx-ui button:hover{border-color:#C6A66A}",
    ".wx-tip{position:absolute;z-index:3;left:clamp(20px,4vw,52px);bottom:28px;max-width:min(520px,70vw);font:400 15px/1.5 " + SANS + ";color:rgba(242,237,228,.72);margin:0;pointer-events:none}",
    ".wx-lab{position:absolute;z-index:3;left:clamp(20px,4vw,52px);top:clamp(96px,14vh,128px);pointer-events:none;color:#F2EDE4}",
    ".wx-lab .n{font:400 11px/1 " + MONO + ";letter-spacing:.2em;color:#C6A66A;margin:0 0 12px}",
    ".wx-lab h2{margin:0;font-family:" + DELA + ";font-weight:400;font-size:clamp(34px,4.6vw,64px);line-height:.92;letter-spacing:-.01em}",
    ".wx-out{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;opacity:0;color:#F2EDE4;text-align:center}",
    ".wx-out-t{font-family:" + DELA + ";font-size:clamp(34px,7vw,110px);line-height:.95;opacity:0}",
    ".wx-out-s{font:400 12px/1 " + MONO + ";letter-spacing:.22em;text-transform:uppercase;color:rgba(242,237,228,.6);margin:28px 0 0;opacity:0}",
    ".wx-card{position:sticky!important;top:0;box-shadow:0 -28px 70px rgba(0,0,0,.55);border-top:1px solid rgba(198,166,106,.32)}",
    ".wx-pause{height:55vh;pointer-events:none}",
    ".wx-num{position:absolute;z-index:3;left:clamp(20px,4vw,52px);top:clamp(96px,14vh,128px);font:400 11px/1 " + MONO + ";letter-spacing:.2em;color:#C6A66A;margin:0;pointer-events:none}",
    "#wx-rip{position:relative;height:100vh;min-height:560px;overflow:hidden;background:#101010;touch-action:pan-y;cursor:grab}",
    "#wx-rip:active{cursor:grabbing}",
    "#wx-rip canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#wx-rip .rf{will-change:transform}",
    "#xopen.wx-fly .xo-l{pointer-events:none!important}",
    "#wx-cb{position:absolute;inset:0;z-index:2;background:#101010;touch-action:pan-y}",
    "#wx-cb canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}",
    "#wx-cb .pad{position:absolute;z-index:2;touch-action:none;cursor:grab}",
    "#wx-cb .pad:active{cursor:grabbing}",
    ".wx-sol{position:absolute;left:0;right:0;top:clamp(96px,15vh,140px);z-index:3;text-align:center;font-family:" + DELA + ";font-size:clamp(28px,4vw,56px);color:#C6A66A;opacity:0;pointer-events:none}",
    "@media (max-width:760px){.wx-tip{bottom:78px;right:20px;max-width:none;font-size:14px}.wx-ui{right:20px!important;left:20px;justify-content:flex-start}}"
  ].join("\n");
  function label(num, title) { var d = document.createElement("div"); d.className = "wx-lab"; d.innerHTML = '<p class="n">' + num + '</p><h2>' + title + '</h2>'; return d; }

  /* ====================== INFINITE ZOOM (themed: every dive is a new city and a new site) ====================== */
  var THEMES = [
    { word: "A WEBSITE", bg: "#101010", ink: "#F2EDE4", dot: "#C6A66A", top: "04 \u00b7 SCROLL INTO THE DOT", sub: "EVERY LEVEL IS A DIFFERENT CITY, AND A DIFFERENT SITE.", city: "snow" },
    { word: "INSIDE A WEBSITE", bg: "#F2EDE4", ink: "#101010", dot: "#8E3B46", top: "LEVEL TWO", sub: "SAME CARE, ONE LEVEL DOWN.", city: "neon" },
    { word: "INSIDE AN IDEA", bg: "#1b0f3a", ink: "#FFD9F2", dot: "#2EE6E6", top: "LEVEL THREE", sub: "EVERY PAGE STARTS AS ONE.", city: "desert" },
    { word: "BUILT BY HAND", bg: "#0c3a3a", ink: "#E8FFF8", dot: "#FFB347", top: "LEVEL FOUR", sub: "NO TEMPLATES. NOT ONE.", city: "harbor" }
  ];
  function makeZoom(cv) {
    var ctx = cv.getContext("2d"), PW = 1600, PH = 900, L = null, dpr = 1, W = 0, H = 0, freeFall = false;
    var R = rng(7), bld = [], stars = [], flakes = [], sigs = [];
    for (var i = 0; i < 160; i++) stars.push([R() * 1600, R() * 420, R() * 1.4 + .3, R()]);
    for (var i = 0; i < 140; i++) flakes.push([R() * 1600, R() * 900, R() * 2 + .8, R() * 30 + 22, R() * 6]);
    var x = -60;
    while (x < 1660) {
      var w = 70 + R() * 120, h = 220 + R() * 380; if (x > 650 && x < 850) { x = 690; w = 220; h = 520; }
      var win = []; for (var g = 0; g < 192; g++) win.push(R());
      bld.push({ x: x, w: w, h: h, t: R(), win: win }); x += w + 4 + R() * 10;
    }
    for (var s = 0; s < 9; s++) sigs.push({ b: Math.floor(R() * bld.length), y: R(), c: R() < .5 ? "#ff3df0" : "#2EE6E6" });
    function layout() {
      var dot = { x: 1390, y: 540, r: 46 };
      var sA = 2 * dot.r / PH, cityX = dot.x - dot.r * 16 / 9, cityY = dot.y - dot.r;
      var win = { x: 752, y: 423, w: 96, h: 54 }, sB = win.w / PW, scr = { x: 560, y: 286, w: 480, h: 270 }, sC = scr.w / PW, s2 = sA * sB * sC;
      var ox = cityX + sA * (win.x + sB * scr.x), oy = cityY + sA * (win.y + sB * scr.y);
      L = { dot: dot, sA: sA, cityX: cityX, cityY: cityY, win: win, sB: sB, scr: scr, sC: sC, s: s2, cx: ox / (1 - s2), cy: oy / (1 - s2) };
    }
    function k() { var m = ctx.getTransform(); return Math.hypot(m.a, m.b) / dpr; }
    function th(d) { return THEMES[((d % THEMES.length) + THEMES.length) % THEMES.length]; }
    function endPage() {
      ctx.fillStyle = "#101010"; ctx.fillRect(0, 0, PW, PH);
      if (H / W > (PH / PW) * 1.25) { /* phones: three big lines that use the full width */
        ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.font = "400 100px " + DELA;
        var fs3 = Math.min(230, 100 * PW * .88 / ctx.measureText("APADANA.").width), lh = fs3 * .95, top = PH / 2 - lh * 1.5 + fs3 * .78 - 30;
        ctx.font = "400 " + fs3 + "px " + DELA; ctx.fillStyle = "#F2EDE4";
        ctx.fillText("THAT'S", PW / 2, top); ctx.fillText("WEST", PW / 2, top + lh);
        var a2 = ctx.measureText("APADANA").width, a3 = ctx.measureText("APADANA.").width;
        ctx.fillText("APADANA", PW / 2 - (a3 - a2) / 2, top + lh * 2);
        ctx.fillStyle = "#C6A66A"; ctx.textAlign = "left"; ctx.fillText(".", PW / 2 - a3 / 2 + a2, top + lh * 2);
        ctx.textAlign = "center"; ctx.font = "400 50px " + MONO; ctx.fillStyle = "rgba(242,237,228,.6)"; ctx.fillText("BUILT BY HAND. EVERY LEVEL.", PW / 2, top + lh * 2 + 110);
        ctx.textAlign = "left"; return;
      }
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = "#F2EDE4";
      var fs = 118; ctx.font = "400 " + fs + "px " + DELA;
      ctx.fillText("THAT'S WEST", PW / 2, PH / 2 - 14);
      var w2 = ctx.measureText("APADANA").width, w3 = ctx.measureText("APADANA.").width;
      ctx.fillText("APADANA", PW / 2 - (w3 - w2) / 2, PH / 2 + fs * .95 - 14);
      ctx.fillStyle = "#C6A66A"; ctx.textAlign = "left"; ctx.fillText(".", PW / 2 - w3 / 2 + w2, PH / 2 + fs * .95 - 14);
      ctx.textAlign = "center"; ctx.font = "400 22px " + MONO; ctx.fillStyle = "rgba(242,237,228,.6)"; ctx.fillText("BUILT BY HAND. EVERY LEVEL.", PW / 2, PH / 2 + fs * .95 + 70);
      ctx.textAlign = "left";
    }
    function page(d, t, depth) {
      if (d >= 4 && !freeFall) { endPage(); return; }
      var T = th(d);
      ctx.fillStyle = T.bg; ctx.fillRect(0, 0, PW, PH);
      ctx.fillStyle = T.ink; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      var D = L.dot, maxW = D.x - D.r * 1.5 - 130, fs = 300; ctx.font = "400 " + fs + "px " + DELA; var m = ctx.measureText(T.word).width; fs = Math.min(300, fs * maxW / m);
      ctx.font = "400 " + fs + "px " + DELA; m = ctx.measureText(T.word).width;
      ctx.fillText(T.word, D.x - D.r * 1.5 - m, D.y + D.r);
      ctx.font = "400 22px " + MONO; ctx.globalAlpha = .6; ctx.fillText(T.top, 110, D.y + D.r - fs * .92 - 30); ctx.fillText(T.sub, 110, D.y + D.r + 70); ctx.globalAlpha = 1;
      var q = k();
      ctx.save(); ctx.beginPath(); ctx.arc(D.x, D.y, D.r, 0, 6.2832); ctx.clip();
      if (depth < 6 && D.r * 2 * q > 3) {
        ctx.save(); ctx.translate(L.cityX, L.cityY); ctx.scale(L.sA, L.sA); city(d, t, depth); ctx.restore();
        var a = clamp((D.r * 2 * q - 40) / 260, 0, 1); ctx.globalAlpha = 1 - a; ctx.fillStyle = T.dot; ctx.fillRect(D.x - D.r, D.y - D.r, D.r * 2, D.r * 2); ctx.globalAlpha = 1;
      } else { ctx.fillStyle = T.dot; ctx.fillRect(D.x - D.r, D.y - D.r, D.r * 2, D.r * 2); }
      ctx.restore();
    }
    var CITY = {
      snow: { sky: ["#050813", "#16203a", "#2a2f4a"], b: ["#0c1220", "#101a2e"], win: "255,196,120", moon: "#f4ead2" },
      neon: { sky: ["#0b0016", "#2a0844", "#5a1059"], b: ["#14061f", "#1d0a2c"], win: "255,80,220", moon: null },
      desert: { sky: ["#2b1240", "#c2475a", "#f3a65a"], b: ["#5a3424", "#6b3f2a"], win: "255,214,150", moon: "#ffd27a" },
      harbor: { sky: ["#03121c", "#0b3046", "#145a6a"], b: ["#071a26", "#0a2333"], win: "170,240,255", moon: "#e8fbff" }
    };
    function city(d, t, depth) {
      var T = th(d), C = CITY[T.city];
      var g = ctx.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, C.sky[0]); g.addColorStop(.6, C.sky[1]); g.addColorStop(1, C.sky[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
      if (T.city !== "desert") for (var i = 0; i < stars.length; i++) { var s = stars[i]; ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * .8 + s[3] * 9)); ctx.fillStyle = "#fff"; ctx.fillRect(s[0], s[1], s[2], s[2]); }
      ctx.globalAlpha = 1;
      if (C.moon) { var mx = T.city === "desert" ? 800 : 1290, my = T.city === "desert" ? 560 : 170, mr = T.city === "desert" ? 210 : 46; var mg = ctx.createRadialGradient(mx, my, mr * .4, mx, my, mr * 3); mg.addColorStop(0, "rgba(255,230,190,.35)"); mg.addColorStop(1, "rgba(255,230,190,0)"); ctx.fillStyle = mg; ctx.fillRect(0, 0, PW, PH); ctx.fillStyle = C.moon; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 6.29); ctx.fill(); }
      if (T.city === "neon") { var hg = ctx.createLinearGradient(0, 500, 0, PH); hg.addColorStop(0, "rgba(255,61,240,0)"); hg.addColorStop(1, "rgba(255,61,240,.35)"); ctx.fillStyle = hg; ctx.fillRect(0, 500, PW, 400); }
      for (var b = 0; b < bld.length; b++) {
        var B = bld[b], hh = T.city === "desert" ? B.h * .55 : B.h, top = PH - hh; if (b === centerIdx()) { hh = B.h; top = PH - hh; }
        ctx.fillStyle = B.t < .5 ? C.b[0] : C.b[1]; ctx.fillRect(B.x, top, B.w, hh);
        var cols = Math.max(2, Math.min(8, Math.floor(B.w / 26))), cw = B.w / cols;
        for (var gy = 0; gy < 22; gy++) for (var gx = 0; gx < cols; gx++) { var v = B.win[gy * 8 + gx], wy = top + 22 + gy * 26; if (wy > PH - 30) continue; if (v > .55) { ctx.fillStyle = "rgba(" + C.win + "," + (v > .9 ? .95 : .3 + v * .4) + ")"; ctx.fillRect(B.x + gx * cw + 6, wy, cw - 12, 12); } }
      }
      if (T.city === "neon") sigs.forEach(function (S) { var B = bld[S.b], y = PH - B.h + 40 + S.y * (B.h - 120); ctx.shadowColor = S.c; ctx.shadowBlur = 24; ctx.fillStyle = S.c; ctx.fillRect(B.x + 8, y, Math.max(20, B.w - 16), 10); ctx.shadowBlur = 0; });
      if (T.city === "desert") { ctx.fillStyle = "#3b2418"; for (var c2 = 0; c2 < 5; c2++) { var cx2 = 120 + c2 * 330; ctx.fillRect(cx2, PH - 160, 22, 160); ctx.fillRect(cx2 - 30, PH - 110, 30, 14); ctx.fillRect(cx2 - 30, PH - 150, 14, 54); ctx.fillRect(cx2 + 22, PH - 130, 28, 14); ctx.fillRect(cx2 + 36, PH - 170, 14, 54); } }
      if (T.city === "harbor") { ctx.fillStyle = "#04121b"; ctx.fillRect(0, PH - 120, PW, 120); for (var w2 = 0; w2 < 40; w2++) { ctx.fillStyle = "rgba(170,240,255," + (.08 + .1 * Math.abs(Math.sin(t + w2))) + ")"; ctx.fillRect((w2 * 97) % PW, PH - 110 + (w2 * 13) % 100, 60, 3); } var bx = 1450; ctx.fillStyle = "#e9eef2"; ctx.fillRect(bx, PH - 330, 30, 210); ctx.fillStyle = "#8E3B46"; ctx.fillRect(bx, PH - 280, 30, 26); var ang = t * .8; ctx.fillStyle = "rgba(255,240,180,.12)"; ctx.beginPath(); ctx.moveTo(bx + 15, PH - 330); ctx.lineTo(bx + 15 + Math.cos(ang) * 900, PH - 330 + Math.sin(ang) * 120 - 60); ctx.lineTo(bx + 15 + Math.cos(ang) * 900, PH - 330 + Math.sin(ang) * 120 + 60); ctx.fill(); }
      var Wn = L.win; ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(Wn.x - 14, Wn.y - 14, Wn.w + 28, Wn.h + 28);
      var wg = ctx.createRadialGradient(Wn.x + 48, Wn.y + 27, 10, Wn.x + 48, Wn.y + 27, 120); wg.addColorStop(0, "rgba(" + C.win + ",.45)"); wg.addColorStop(1, "rgba(" + C.win + ",0)"); ctx.fillStyle = wg; ctx.fillRect(Wn.x - 120, Wn.y - 120, Wn.w + 240, Wn.h + 240);
      var q = k(); ctx.save(); ctx.beginPath(); ctx.rect(Wn.x, Wn.y, Wn.w, Wn.h); ctx.clip();
      if (Wn.w * q > 3) { ctx.save(); ctx.translate(Wn.x, Wn.y); ctx.scale(L.sB, L.sB); room(d, t, depth); ctx.restore(); } else { ctx.fillStyle = "rgb(" + C.win + ")"; ctx.fillRect(Wn.x, Wn.y, Wn.w, Wn.h); }
      ctx.restore(); ctx.strokeStyle = "rgba(0,0,0,.7)"; ctx.lineWidth = 3; ctx.strokeRect(Wn.x, Wn.y, Wn.w, Wn.h);
      if (T.city === "snow" && SEASON) { ctx.fillStyle = "#e9eef7"; ctx.fillRect(0, PH - 26, PW, 26); ctx.fillStyle = "rgba(255,255,255,.9)"; for (var f = 0; f < flakes.length; f++) { var F = flakes[f], fy = (F[1] + t * F[3]) % PH, fx = F[0] + Math.sin(t + F[4]) * 14; ctx.beginPath(); ctx.arc(fx, fy, F[2], 0, 6.29); ctx.fill(); } }
    }
    var _ci = -1; function centerIdx() { if (_ci < 0) for (var i = 0; i < bld.length; i++) if (bld[i].x === 690) _ci = i; return _ci; }
    var ROOM = { snow: ["#3b2417", "#1a0f09", "255,190,110"], neon: ["#2a0a3a", "#12041c", "255,61,240"], desert: ["#7a3e26", "#3a1a10", "255,200,120"], harbor: ["#0d3446", "#061822", "170,240,255"] };
    function room(d, t, depth) {
      var T = th(d), RM = ROOM[T.city];
      var g = ctx.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, RM[0]); g.addColorStop(1, RM[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
      var lg = ctx.createRadialGradient(1300, 380, 20, 1300, 380, 520); lg.addColorStop(0, "rgba(" + RM[2] + ",.4)"); lg.addColorStop(1, "rgba(" + RM[2] + ",0)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, PW, PH);
      var cols = ["#B8323A", "#C6A66A", "#F2EDE4", "#5E8A64"];
      if (T.city === "snow" && SEASON) {
        ctx.strokeStyle = "rgba(60,40,25,.9)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 70); for (var i = 0; i <= 16; i++) ctx.quadraticCurveTo(i * 100 + 50, 110, i * 100 + 100, 70); ctx.stroke();
        for (var i = 0; i < 32; i++) { var lx = i * 50 + 25, ly = 70 + 18 * Math.sin((lx % 100) / 100 * Math.PI); ctx.globalAlpha = .55 + .45 * Math.abs(Math.sin(t * 2 + i)); ctx.fillStyle = cols[i % 4]; ctx.beginPath(); ctx.arc(lx, ly + 10, 7, 0, 6.29); ctx.fill(); }
        ctx.globalAlpha = 1; ctx.fillStyle = "#2f4a36";
        for (var j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(250, 250 + j * 70); ctx.lineTo(180 - j * 35, 360 + j * 80); ctx.lineTo(320 + j * 35, 360 + j * 80); ctx.fill(); }
        ctx.fillStyle = "#4a2e1a"; ctx.fillRect(235, 600, 30, 40); ctx.fillStyle = "#C6A66A"; ctx.beginPath(); ctx.arc(250, 245, 14, 0, 6.29); ctx.fill();
        for (var o = 0; o < 14; o++) { ctx.fillStyle = cols[o % 4]; ctx.beginPath(); ctx.arc(170 + (o * 53) % 170, 330 + (o * 37) % 260, 8, 0, 6.29); ctx.fill(); }
      } else if (T.city === "neon") {
        ctx.shadowColor = "#ff3df0"; ctx.shadowBlur = 30; ctx.strokeStyle = "#ff3df0"; ctx.lineWidth = 8; ctx.strokeRect(150, 200, 260, 120); ctx.fillStyle = "#ff3df0"; ctx.font = "400 64px " + DELA; ctx.fillText("OPEN", 172, 290); ctx.shadowBlur = 0;
      } else if (T.city === "desert") {
        ctx.fillStyle = "#b85a35"; ctx.fillRect(210, 560, 90, 80); ctx.fillStyle = "#4f7a45"; ctx.fillRect(240, 380, 30, 180); ctx.fillRect(205, 430, 35, 18); ctx.fillRect(205, 400, 18, 48); ctx.fillRect(270, 450, 34, 18); ctx.fillRect(288, 410, 18, 58);
      } else {
        ctx.strokeStyle = "#c9a36b"; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(270, 360, 110, 0, 6.29); ctx.stroke(); ctx.fillStyle = "rgba(170,240,255,.25)"; ctx.beginPath(); ctx.arc(270, 360, 96, 0, 6.29); ctx.fill();
      }
      ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(0, 640, PW, 260); ctx.fillStyle = "rgba(255,255,255,.06)"; ctx.fillRect(0, 640, PW, 14);
      var S = L.scr; ctx.fillStyle = "#151515"; ctx.fillRect(S.x - 18, S.y - 18, S.w + 36, S.h + 36);
      ctx.fillStyle = "#2a2a2a"; ctx.beginPath(); ctx.moveTo(S.x - 60, 660); ctx.lineTo(S.x + S.w + 60, 660); ctx.lineTo(S.x + S.w + 20, S.y + S.h + 18); ctx.lineTo(S.x - 20, S.y + S.h + 18); ctx.fill();
      var q = k(); ctx.save(); ctx.beginPath(); ctx.rect(S.x, S.y, S.w, S.h); ctx.clip();
      if (S.w * q > 2) { ctx.save(); ctx.translate(S.x, S.y); ctx.scale(L.sC, L.sC); page(d + 1, t, depth + 1); ctx.restore(); } else { ctx.fillStyle = (d + 1 >= 4 && !freeFall) ? "#101010" : th(d + 1).bg; ctx.fillRect(S.x, S.y, S.w, S.h); }
      ctx.restore();
      if (d + 1 >= 4 && !freeFall) return; /* the ending has no screen gloss, so it blends into the black around it */
      var sg = ctx.createLinearGradient(S.x, S.y, S.x + S.w, S.y + S.h); sg.addColorStop(0, "rgba(255,255,255,.06)"); sg.addColorStop(.5, "rgba(255,255,255,0)"); ctx.fillStyle = sg; ctx.fillRect(S.x, S.y, S.w, S.h);
    }
    return {
      resize: function () { var s = fit(cv, 1.5); W = s.w; H = s.h; dpr = s.d; layout(); },
      draw: function (P, t, ff) {
        if (!L) return; freeFall = !!ff;
        var n = Math.floor(P), f = P - n, Z = Math.pow(1 / L.s, f);
        var tall = H / W > (PH / PW) * 1.25;
        var base = tall ? W / PW : Math.max(W / PW, H / PH), offX = (W - PW * base) / 2, offY = (H - PH * base) / 2, sc = base * Z * dpr;
        ctx.setTransform(sc, 0, 0, sc, (offX + base * L.cx * (1 - Z)) * dpr, (offY + base * L.cy * (1 - Z)) * dpr);
        page(n, t, 0); ctx.setTransform(1, 0, 0, 1, 0, 0);
        if (tall) {
          var SX = function (x, c) { return offX + base * (c + (x - c) * Z); }, SY = function (y, c) { return offY + base * (c + (y - c) * Z); };
          var band = function (x0, y0, x1, y1, a) { if (a <= 0) return; ctx.save(); ctx.scale(dpr, dpr); ctx.globalAlpha = a; ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.fill("evenodd"); ctx.restore(); };
          band(SX(0, L.cx), SY(0, L.cy), SX(PW, L.cx), SY(PH, L.cy), 1);
          var ox = L.cx * (1 - L.s), oy = L.cy * (1 - L.s), a2 = clamp((f - .86) / .14, 0, 1);
          band(SX(ox, L.cx), SY(oy, L.cy), SX(ox + L.s * PW, L.cx), SY(oy + L.s * PH, L.cy), a2 * a2 * (3 - 2 * a2));
        }
      }
    };
  }

  /* ====================== RUBIK'S CUBE (under the curve) ====================== */
  var CUBE_COL = [["#A9444F", "#E0A796"], ["#F4EFE6", "#D2B274"], ["#2F8273", "#3E62AC"]]; /* [axis][+,-]: x burgundy/blush, y ivory/champagne, z teal/ink blue */
  function rot90(v, ax, k) { var x = v[0], y = v[1], z = v[2], i; for (i = 0; i < k; i++) { var a = x, b = y, c = z; if (ax === 0) { y = -c; z = b; } else if (ax === 1) { x = c; z = -a; } else { x = -b; y = a; } } return [x, y, z]; }
  function rotC(v, ax, t) { var c = Math.cos(t), s = Math.sin(t), x = v[0], y = v[1], z = v[2]; if (ax === 0) return [x, y * c - z * s, y * s + z * c]; if (ax === 1) return [x * c + z * s, y, -x * s + z * c]; return [x * c - y * s, x * s + y * c, z]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16); return "rgb(" + Math.round(((n >> 16) & 255) * k) + "," + Math.round(((n >> 8) & 255) * k) + "," + Math.round((n & 255) * k) + ")"; }

  function mountCube() {
    var light = document.getElementById("x-light"), hold = document.getElementById("xshold");
    if (!light || !hold || document.getElementById("wx-cb")) return null;
    [].forEach.call(light.children, function (ch) { if (!ch.classList.contains("xs-cv")) ch.style.visibility = "hidden"; });
    var bandCv = light.querySelector(".xs-cv"); if (bandCv) bandCv.style.zIndex = "6";
    var sec = document.createElement("div"); sec.id = "wx-cb"; sec.setAttribute("aria-label", "A Rubik's Cube you can play with");
    sec.innerHTML = '<canvas></canvas><div class="pad"></div><p class="wx-tip">' + (TOUCH ? "Drag a face to turn it. Drag around the cube to spin it." : "Drag a face to turn it. Drag anywhere else to spin the cube.") + '</p><div class="wx-ui" style="right:calc(clamp(20px,4vw,52px) + 64px);bottom:22px"><button type="button" data-m>Scramble</button><button type="button" data-r>Reset</button></div><div class="wx-sol">SOLVED.</div>';
    light.appendChild(sec);
    var cv = sec.querySelector("canvas"), ctx = cv.getContext("2d"), pad = sec.querySelector(".pad"), sol = sec.querySelector(".wx-sol");
    var W = 0, H = 0, d = 1, U = 60, CX = 0, CY = 0, CY0 = 0, F = 11, wantH = "", padH = 0, padTop = -1;
    var yaw = -0.62, pitch = 0.5, cubies = [], hits = [];
    var turn = null, anim = null, queue = [], drag = null, lastTouch = -1e9, scrambled = false, moved = false, solT = -1;

    function reset() {
      cubies = []; queue = []; anim = null; turn = null;
      for (var x = -1; x <= 1; x++) for (var y = -1; y <= 1; y++) for (var z = -1; z <= 1; z++) {
        if (!x && !y && !z) continue; var p = [x, y, z], f = [];
        for (var i = 0; i < 3; i++) for (var s = -1; s <= 1; s += 2) { var n = [0, 0, 0]; n[i] = s; f.push({ n: n, c: p[i] === s ? CUBE_COL[i][s > 0 ? 0 : 1] : null }); }
        cubies.push({ p: p, f: f });
      }
    }
    function apply(ax, layer, k) {
      k = ((k % 4) + 4) % 4; if (!k) return;
      cubies.forEach(function (q) { if (q.p[ax] !== layer) return; q.p = rot90(q.p, ax, k); q.f.forEach(function (fc) { fc.n = rot90(fc.n, ax, k); }); });
    }
    function solved() {
      var seen = {};
      for (var i = 0; i < cubies.length; i++) for (var j = 0; j < 6; j++) { var fc = cubies[i].f[j]; if (!fc.c) continue; var key = fc.n.join(","); if (seen[key] && seen[key] !== fc.c) return false; seen[key] = fc.c; }
      return true;
    }
    function view(v) { /* yaw about y, then pitch about x */
      var cy = Math.cos(yaw), sy = Math.sin(yaw), x = v[0] * cy + v[2] * sy, z = -v[0] * sy + v[2] * cy, y = v[1];
      var cp = Math.cos(pitch), sp = Math.sin(pitch); return [x, y * cp - z * sp, y * sp + z * cp];
    }
    function proj(v) { var k = F / (F - v[2]); return [CX + v[0] * U * k, CY - v[1] * U * k]; }
    function curAngle() { return anim ? anim.from + (anim.to - anim.from) * sstep(0, 1, clamp((performance.now() - anim.t0) / anim.dur, 0, 1)) : turn ? turn.ang : 0; }
    function active() { return anim || (turn && turn.ax != null ? turn : null); }

    function quad(pts, r) {
      ctx.beginPath();
      for (var i = 0; i < 4; i++) {
        var P = pts[i], A = pts[(i + 3) % 4], B = pts[(i + 1) % 4];
        var a = [P[0] + (A[0] - P[0]) * r, P[1] + (A[1] - P[1]) * r], b = [P[0] + (B[0] - P[0]) * r, P[1] + (B[1] - P[1]) * r];
        if (i) ctx.lineTo(a[0], a[1]); else ctx.moveTo(a[0], a[1]);
        ctx.quadraticCurveTo(P[0], P[1], b[0], b[1]);
      }
      ctx.closePath();
    }
    var L = (function () { var v = [-0.35, 0.75, 0.56], m = Math.hypot(v[0], v[1], v[2]); return [v[0] / m, v[1] / m, v[2] / m]; })();
    function draw(t) {
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
      /* soft champagne floor light under the cube */
      var g = ctx.createRadialGradient(CX, CY + U * 2.6, 0, CX, CY + U * 2.6, U * 4.2); g.addColorStop(0, "rgba(198,166,106,.10)"); g.addColorStop(1, "rgba(198,166,106,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var A = active(), ang = curAngle(), groups = [[], [], []], H2 = 0.485, S2 = 0.40;
      cubies.forEach(function (q) {
        var inL = A && q.p[A.ax] === A.layer, gi = A ? q.p[A.ax] + 1 : 1;
        q.f.forEach(function (fc) {
          var n = fc.n, nb = [q.p[0] + n[0], q.p[1] + n[1], q.p[2] + n[2]];
          var interior = Math.abs(nb[0]) <= 1 && Math.abs(nb[1]) <= 1 && Math.abs(nb[2]) <= 1;
          if (interior && !(A && n[A.ax] !== 0)) return;
          var ai = n[0] ? 0 : n[1] ? 1 : 2, t1 = [0, 0, 0], t2 = [0, 0, 0]; t1[(ai + 1) % 3] = 1; t2[(ai + 2) % 3] = 1;
          function corner(h, e, a, b) { var c = [q.p[0] + n[0] * H2 + (t1[0] * a + t2[0] * b) * h, q.p[1] + n[1] * H2 + (t1[1] * a + t2[1] * b) * h, q.p[2] + n[2] * H2 + (t1[2] * a + t2[2] * b) * h]; c[0] += n[0] * e; c[1] += n[1] * e; c[2] += n[2] * e; if (inL) c = rotC(c, A.ax, ang); return view(c); }
          var nw = inL ? rotC(n, A.ax, ang) : n, nv = view(nw), cen = corner(0, 0, 0, 0);
          if (nv[0] * (0 - cen[0]) + nv[1] * (0 - cen[1]) + nv[2] * (F - cen[2]) <= 0) return;
          var body = [corner(H2, 0, -1, -1), corner(H2, 0, 1, -1), corner(H2, 0, 1, 1), corner(H2, 0, -1, 1)];
          var stk = fc.c && !interior ? [corner(S2, .002, -1, -1), corner(S2, .002, 1, -1), corner(S2, .002, 1, 1), corner(S2, .002, -1, 1)] : null;
          groups[gi].push({ z: cen[2], body: body, stk: stk, col: fc.c, lit: Math.max(0, nv[0] * L[0] + nv[1] * L[1] + nv[2] * L[2]), q: q, n: n });
        });
      });
      var order = [0, 1, 2];
      if (A) { var e = [0, 0, 0]; order.sort(function (a, b) { e[A.ax] = a - 1; var za = view(e)[2]; e[A.ax] = b - 1; return za - view(e)[2]; }); }
      hits = [];
      order.forEach(function (gi) {
        groups[gi].sort(function (a, b) { return a.z - b.z; }).forEach(function (o) {
          var bp = o.body.map(proj); quad(bp, .1); ctx.fillStyle = shade("#1a1a1a", .7 + .5 * o.lit); ctx.fill(); ctx.strokeStyle = "#0b0b0b"; ctx.lineWidth = 1; ctx.stroke();
          if (o.stk) {
            var sp = o.stk.map(proj); quad(sp, .22); ctx.fillStyle = shade(o.col, .8 + .24 * o.lit); ctx.fill();
            ctx.save(); ctx.clip(); var gl = ctx.createLinearGradient(sp[0][0], sp[0][1], sp[2][0], sp[2][1]); gl.addColorStop(0, "rgba(255,255,255," + (.10 * o.lit).toFixed(3) + ")"); gl.addColorStop(.5, "rgba(255,255,255,0)"); ctx.fillStyle = gl; ctx.fill(); ctx.restore();
            hits.push({ pts: bp, q: o.q, n: o.n });
          }
        });
      });
      /* shadow under the cube */
      ctx.save(); ctx.globalCompositeOperation = "destination-over"; var sh = ctx.createRadialGradient(CX, CY + U * 2.55, 0, CX, CY + U * 2.55, U * 2.2); sh.addColorStop(0, "rgba(0,0,0,.55)"); sh.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = sh; ctx.beginPath(); ctx.ellipse(CX, CY + U * 2.55, U * 2.3, U * .45, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    function inside(pt, poly) { var c = false; for (var i = 0, j = 3; i < 4; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
    function local(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function scr(v) { return proj(view(v)); }

    pad.addEventListener("pointerdown", function (e) {
      lastTouch = performance.now(); var pt = local(e), hit = null;
      if (!anim && !queue.length) for (var i = hits.length - 1; i >= 0; i--) if (inside(pt, hits[i].pts)) { hit = hits[i]; break; }
      drag = { s: pt, l: pt, hit: hit }; turn = null; try { pad.setPointerCapture(e.pointerId); } catch (x) {}
      e.preventDefault();
    });
    pad.addEventListener("pointermove", function (e) {
      if (!drag) return; lastTouch = performance.now(); var pt = local(e), dx = pt[0] - drag.l[0], dy = pt[1] - drag.l[1]; drag.l = pt;
      if (!drag.hit) { yaw += dx * .0085; pitch = clamp(pitch + dy * .0085, -1.25, 1.25); return; }
      var mx = pt[0] - drag.s[0], my = pt[1] - drag.s[1];
      if (!turn) {
        if (Math.hypot(mx, my) < 9) return;
        var n = drag.hit.n, q = drag.hit.q, c0 = [q.p[0] + n[0] * .5, q.p[1] + n[1] * .5, q.p[2] + n[2] * .5], s0 = scr(c0), best = null;
        for (var i = 0; i < 3; i++) { if (n[i]) continue; var t = [0, 0, 0]; t[i] = 1; var s1 = scr([c0[0] + t[0], c0[1] + t[1], c0[2] + t[2]]), v = [s1[0] - s0[0], s1[1] - s0[1]], len = Math.hypot(v[0], v[1]) || 1, dot = (mx * v[0] + my * v[1]) / len; if (!best || Math.abs(dot) > Math.abs(best.dot)) best = { t: t, v: [v[0] / len, v[1] / len], len: len, dot: dot }; }
        var a = cross(n, best.t), ax = a[0] ? 0 : a[1] ? 1 : 2;
        turn = { ax: ax, layer: q.p[ax], sgn: a[ax], v: best.v, len: best.len, ang: 0 };
      }
      turn.ang = turn.sgn * ((mx * turn.v[0] + my * turn.v[1]) / (turn.len * 1.35)) * (Math.PI / 2);
    });
    function up() {
      if (turn) { var k = Math.round(turn.ang / (Math.PI / 2)); anim = { ax: turn.ax, layer: turn.layer, from: turn.ang, to: k * Math.PI / 2, k: k, t0: performance.now(), dur: 160, user: true }; turn = null; }
      drag = null;
    }
    pad.addEventListener("pointerup", up); pad.addEventListener("pointercancel", up);
    sec.querySelector("[data-m]").onclick = function () {
      if (anim || queue.length) return; lastTouch = performance.now(); var R = rng(Date.now()), prev = -1;
      for (var i = 0; i < 22; i++) { var ax; do { ax = Math.floor(R() * 3); } while (ax === prev); prev = ax; queue.push({ ax: ax, layer: Math.floor(R() * 3) - 1, k: R() < .5 ? 1 : -1 }); }
      scrambled = true; moved = false; solT = -1;
    };
    sec.querySelector("[data-r]").onclick = function () { reset(); scrambled = false; solT = -1; lastTouch = performance.now(); };

    function size() {
      var s = fit(cv, 2); W = s.w; H = s.h; d = s.d;
      var S = PHONE ? Math.min(W * 1.45, H * .7) : TOUCH ? Math.min(W * .8, H * .62) : Math.min(W * .62, H * .74);
      U = S / 5.3 * .8; CX = W / 2; CY0 = H * (PHONE ? .47 : .5);
      if (TOUCH) {
        var pw = PHONE ? W * .96 : Math.min(W * .82, H * .72); padH = PHONE ? Math.min(H * .7, W * 1.4) : Math.min(H * .7, W * .75); padTop = CY0 - padH / 2;
        pad.style.cssText = "left:" + ((W - pw) / 2) + "px;width:" + pw + "px;top:" + padTop + "px;height:" + padH + "px";
      } else { padH = 0; pad.style.cssText = "left:0;width:100%;top:84px;bottom:84px"; }
      if (!hold.dataset.wxH) hold.dataset.wxH = String(hold.getBoundingClientRect().height);
      wantH = (+hold.dataset.wxH + innerHeight * (PHONE ? 1.3 : 1.45)) + "px"; hold.style.height = wantH;
    }
    reset(); size();
    var ro = new ResizeObserver(size); ro.observe(sec);
    var last = performance.now();
    function loop(now) {
      if (!sec.isConnected) return; requestAnimationFrame(loop);
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (wantH && Math.abs(parseFloat(hold.style.height) - parseFloat(wantH)) > 1) hold.style.height = wantH;
      var r = light.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
      if (!drag && !REDUCE && now - lastTouch > 3500) yaw += dt * .16;
      var lt = light.getBoundingClientRect().top, hr2 = hold.getBoundingClientRect(), span = Math.max(1, hr2.height - innerHeight);
      CY = CY0 - Math.max(0, lt) - H * .16 * clamp(-hr2.top / span, 0, 1); /* fixed while the curve lifts, then drifts up slowly */
      if (padH) { var ptop = CY - padH / 2; if (Math.abs(ptop - padTop) > .5) { padTop = ptop; pad.style.top = ptop + "px"; } } /* the touch box travels with the cube */
      if (anim && now - anim.t0 >= anim.dur) { apply(anim.ax, anim.layer, anim.k); var wasUser = anim.user; anim = null; if (wasUser) moved = true; if (scrambled && moved && !queue.length && solved()) { scrambled = false; solT = now; } }
      if (!anim && !drag && queue.length) { var m = queue.shift(); anim = { ax: m.ax, layer: m.layer, from: 0, to: m.k * Math.PI / 2, k: m.k, t0: now, dur: 105 }; }
      draw(now / 1000);
      var sa = solT < 0 ? 0 : clamp((now - solT) / 400, 0, 1) * clamp((solT + 3200 - now) / 600, 0, 1);
      sol.style.opacity = String(sa);
    }
    requestAnimationFrame(loop);
    return sec;
  }

  /* ====================== SECOND CURVE: Gravity off rises over the cube ====================== */
  function mountCurve2() {
    var grav = document.getElementById("x-grav"), hold = document.getElementById("xshold");
    if (!grav || !hold || document.getElementById("wx-c2")) return null;
    var lp = document.querySelector(".wa-hdr svg path"), lsvg = lp && lp.ownerSVGElement, vb = lsvg && (lsvg.getAttribute("viewBox") || "").split(/[ ,]+/).map(Number);
    var mark = null; try { if (lp && vb && vb.length === 4) mark = new Path2D(lp.getAttribute("d")); } catch (e) { mark = null; }
    var cv = document.createElement("canvas"); cv.id = "wx-c2"; cv.setAttribute("aria-hidden", "true");
    grav.insertBefore(cv, grav.firstChild);
    grav.style.position = "relative"; grav.style.zIndex = "3";
    var ctx = cv.getContext("2d"), W = 0, d = 1, T = 44, SAG = 160, CH = 0;
    function size() {
      grav.style.marginTop = (-innerHeight) + "px";
      W = grav.getBoundingClientRect().width; T = PHONE ? 30 : clamp(W * .031, 30, 48); SAG = PHONE ? W * .16 : clamp(W * .12, 90, 210);
      CH = Math.ceil(SAG + T + 4); d = Math.min(DPR, 2);
      cv.style.cssText = "position:absolute;left:0;top:0;width:" + W + "px;height:" + CH + "px;z-index:60;pointer-events:none";
      cv.width = Math.round(W * d); cv.height = Math.round(CH * d);
    }
    size(); addEventListener("resize", size);
    function arcY0(x, sag) { if (sag < .5) return 0; var R = (W * W / 4 + sag * sag) / (2 * sag), dx = x - W / 2; return sag - (Math.sqrt(Math.max(0, R * R - dx * dx)) - (R - sag)); }
    var lastSag = -1, lastO = 1;
    function loop() {
      if (!cv.isConnected) return; requestAnimationFrame(loop);
      var r = grav.getBoundingClientRect(); if (r.top > innerHeight + 10 || r.bottom < -10) return;
      var p = clamp(1 - r.top / innerHeight, 0, 1), sag = SAG * (1 - sstep(.6, 1, p)), o = -(T + 4) * sstep(.86, 1, p);
      if (Math.abs(sag - lastSag) < .3 && Math.abs(o - lastO) < .3) return; lastSag = sag; lastO = o;
      function arcY(x, sg) { return arcY0(x, sg) + o; }
      /* clip the section to the dome */
      var pts = [], N = 48; for (var i = 0; i <= N; i++) { var x = W * i / N; pts.push(x.toFixed(1) + " " + arcY(x, sag).toFixed(1)); }
      grav.style.clipPath = (sag < .5 && o >= -.5) ? "" : (o <= -T - 3) ? "" : 'path("M ' + pts.join(" L ") + " L " + W.toFixed(1) + " " + (r.height + 2).toFixed(1) + " L 0 " + (r.height + 2).toFixed(1) + ' Z")';
      /* ivory band with the WA mark along the curve */
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, CH);
      ctx.beginPath(); for (i = 0; i <= 96; i++) { x = W * i / 96; var y = arcY(x, sag); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      for (i = 96; i >= 0; i--) { x = W * i / 96; ctx.lineTo(x, arcY(x, sag) + T); }
      ctx.closePath(); ctx.fillStyle = "#F2EDE4"; ctx.fill();
      if (mark) {
        var gh = T * .5, sc = gh / vb[3], gw = vb[2] * sc, step = gw * 2.1, off = (W / 2) % step;
        ctx.fillStyle = "#101010";
        for (x = off - step; x < W + step; x += step) {
          var cx = x, cy = arcY(cx, sag) + T / 2, a = Math.atan2(arcY(cx + 2, sag) - arcY(cx - 2, sag), 4);
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.translate(-gw / 2, -gh / 2); ctx.scale(sc, sc); ctx.translate(-vb[0], -vb[1]); ctx.fill(mark, "evenodd"); ctx.restore();
        }
      }
    }
    requestAnimationFrame(loop);
    return cv;
  }

  /* ====================== INFINITE ZOOM (now the last section, before the footer) ====================== */
  function mountZoom() {
    var name = document.getElementById("x-name");
    if (!name || document.getElementById("wx-zc")) return null;
    var zh = document.createElement("div"); zh.id = "wx-zh";
    zh.innerHTML = '<div id="wx-zoom"></div>';
    var stage = zh.firstChild;
    var sec = document.createElement("div"); sec.id = "wx-zc"; sec.setAttribute("aria-label", "Infinite zoom"); sec.innerHTML = "<canvas></canvas>";
    var tip = document.createElement("p"); tip.className = "wx-tip"; sec.appendChild(tip);
    var ui = document.createElement("div"); ui.className = "wx-ui"; ui.style.cssText = "right:calc(clamp(20px,4vw,52px) + 64px);bottom:22px";
    ui.innerHTML = '<button type="button" data-k>Keep falling</button><button type="button" data-s>Skip ↓</button>'; sec.appendChild(ui);
    var out = document.createElement("div"); out.className = "wx-out"; out.innerHTML = '<div class="wx-out-t">THAT\'S WEST<br>APADANA<span style="color:#C6A66A">.</span></div><p class="wx-out-s">Built by hand. Every level.</p>'; sec.appendChild(out);
    stage.appendChild(sec); var outT = out.querySelector(".wx-out-t"), outS = out.querySelector(".wx-out-s");
    var after = document.getElementById("xnask") || name; after.parentNode.insertBefore(zh, after.nextSibling);
    var Z = makeZoom(sec.querySelector("canvas")), LEN = 0;
    var END = 0; function size() { LEN = innerHeight * (PHONE ? 4.1 : 5.2); END = innerHeight * 1.25; zh.style.height = (innerHeight + LEN + END + (+(zh.dataset.wxLead || 0))) + "px"; Z.resize(); }
    size(); addEventListener("resize", size); window.__wxZoomSize = size;
    var keep = false, free = 0, P = 0, t0 = performance.now(), last = t0;
    ui.querySelector("[data-k]").onclick = function () { keep = !keep; free = P; this.textContent = keep ? "Stop falling" : "Keep falling"; };
    ui.querySelector("[data-s]").onclick = function () { /* skip lands on the ending ("That's West Apadana"), not mid-dive */
      if (keep) { keep = false; ui.querySelector("[data-k]").textContent = "Keep falling"; }
      var r = zh.getBoundingClientRect(), lead = +(zh.dataset.wxLead || 0);
      scrollTo({ top: r.top + scrollY + lead + LEN + innerHeight * .3, behavior: "smooth" }); };
    function loop(nw) {
      if (!sec.isConnected) return; requestAnimationFrame(loop);
      var dt = Math.min(.05, (nw - last) / 1000); last = nw;
      var r = zh.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
      var lead = +(zh.dataset.wxLead || 0), rt = r.top + lead, dz = innerHeight * .4, target = clamp((-rt - dz) / (LEN - dz), 0, 1) * 4;
      if (keep) { free += dt * (REDUCE ? 0 : .22); target = free; }
      P += (target - P) * (REDUCE ? 1 : .2); if (!keep && target >= 4 && P > 3.995) P = 4;
      var exitA = keep ? 0 : clamp((P - 3.55) / .35, 0, 1);
      Z.draw(keep ? P : Math.min(P, 4), (nw - t0) / 1000, keep);
      out.style.display = "none";
      ui.style.opacity = String(1 - exitA); ui.style.visibility = exitA > .5 ? "hidden" : ""; [].forEach.call(ui.querySelectorAll("button"), function (b) { if (exitA > .05 || rt > 2) b.dataset.wxPull = "1"; else delete b.dataset.wxPull; });
      var depth = Math.floor(P) + 1;
      tip.style.opacity = String(1 - exitA);
      tip.textContent = P < .15 ? "Scroll to fall into the dot." : keep ? "Level " + depth + ". Free fall." : "Level " + Math.min(depth, 4) + " of 4. Keep scrolling.";
    }
    requestAnimationFrame(loop);
    return sec;
  }

  /* ====================== RIP ====================== */
  function mountRip() {
    var peel = document.getElementById("x-peel"); if (!peel || document.getElementById("wx-rip")) return null;
    var sec = document.createElement("section"); sec.id = "wx-rip"; sec.setAttribute("aria-label", "Rip the page");
    sec.innerHTML = '<canvas class="rb"></canvas><canvas class="rf"></canvas><canvas class="rx"></canvas>';
    var tip = document.createElement("p"); tip.className = "wx-tip"; tip.textContent = matchMedia("(pointer: coarse)").matches ? "This page is paper. Swipe sideways to tear it." : "This page is paper. Grab anywhere and tear it."; sec.appendChild(tip);
    var ui = document.createElement("div"); ui.className = "wx-ui"; ui.style.cssText = "right:calc(clamp(20px,4vw,52px) + 64px);bottom:22px"; ui.innerHTML = '<button type="button">Start over</button>'; sec.appendChild(ui);
    peel.parentNode.insertBefore(sec, peel);
    var back = sec.querySelector(".rb"), front = sec.querySelector(".rf"), fx = sec.querySelector(".rx");
    var bctx = back.getContext("2d"), fctx = front.getContext("2d"), xctx = fx.getContext("2d");
    var W = 0, H = 0, d = 1, layer = 0, path = null, pieces = [], mask, mctx, swapping = false;
    var LAYERS = [site, galaxy, sea]; if (SEASON) LAYERS.push(snow);
    function sizeAll() { [back, front, fx].forEach(function (c) { var s = fit(c, 1.5); W = s.w; H = s.h; d = s.d; }); mask = document.createElement("canvas"); mask.width = Math.ceil(W / 8); mask.height = Math.ceil(H / 8); mctx = mask.getContext("2d"); }
    function paint(c, fn) { c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, W, H); fn(c); }
    function setup() { sizeAll(); paint(fctx, LAYERS[layer % LAYERS.length]); paint(bctx, LAYERS[(layer + 1) % LAYERS.length]); front.style.transition = "none"; front.style.transform = ""; }
    function big(c, txt, y, col, maxW) { var fs = 200; c.font = "400 " + fs + "px " + DELA; var m = c.measureText(txt).width; fs = Math.min(fs * maxW / m, H * .2); c.font = "400 " + fs + "px " + DELA; c.fillStyle = col; c.fillText(txt, W * .07, y); return fs; }
    function small(c, txt, y, col) { c.font = "400 " + clamp(W / 90, 11, 14) + "px " + MONO; c.fillStyle = col; c.fillText(txt, W * .07, y); }
    function site(c) {
      c.fillStyle = "#101010"; c.fillRect(0, 0, W, H);
      var fs = big(c, "TEAR IT", H * .66, "#F2EDE4", W * .7); c.font = "400 " + fs + "px " + DELA; var tw = c.measureText("TEAR IT").width;
      c.fillStyle = "#C6A66A"; c.beginPath(); c.arc(W * .07 + tw + fs * .16, H * .66 - fs * .09, fs * .09, 0, 6.29); c.fill();
      small(c, "THIS PAGE IS PAPER. EVERY BRAND HAS ANOTHER LAYER.", H * .66 + 48, "rgba(242,237,228,.5)");
    }
    function galaxy(c) {
      var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#070417"); g.addColorStop(1, "#0b1a2e"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      var R = rng(11);
      [["rgba(140,60,200,.38)", .3, .35, .5], ["rgba(40,160,200,.3)", .7, .6, .45], ["rgba(198,166,106,.28)", .55, .3, .3]].forEach(function (n) { var rg = c.createRadialGradient(W * n[1], H * n[2], 0, W * n[1], H * n[2], Math.max(W, H) * n[3]); rg.addColorStop(0, n[0]); rg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = rg; c.fillRect(0, 0, W, H); });
      for (var i = 0; i < 900; i++) { c.globalAlpha = R() * .9 + .1; c.fillStyle = "#fff"; var s = R() < .97 ? R() * 1.3 + .3 : 2.4; c.fillRect(R() * W, R() * H, s, s); }
      c.globalAlpha = 1; var px = W * .78, py = H * .34, pr = Math.min(W, H) * .12, pg = c.createRadialGradient(px - pr * .4, py - pr * .4, pr * .1, px, py, pr);
      pg.addColorStop(0, "#e8c99a"); pg.addColorStop(1, "#5a3a22"); c.fillStyle = pg; c.beginPath(); c.arc(px, py, pr, 0, 6.29); c.fill();
      c.strokeStyle = "rgba(242,237,228,.5)"; c.lineWidth = 2; c.beginPath(); c.ellipse(px, py, pr * 1.8, pr * .4, -.3, 0, 6.29); c.stroke();
      big(c, "THERE'S ALWAYS", H * .64, "#F2EDE4", W * .7); big(c, "ANOTHER LAYER.", H * .64 + Math.min(H * .2, W * .1), "#C6A66A", W * .7);
    }
    function sea(c) {
      var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0d5c7a"); g.addColorStop(1, "#03182a"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      var R = rng(5);
      for (var i = 0; i < 7; i++) { var x = R() * W, rg = c.createLinearGradient(x, 0, x + 120, H); rg.addColorStop(0, "rgba(200,240,255,.18)"); rg.addColorStop(1, "rgba(200,240,255,0)"); c.fillStyle = rg; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 60 + R() * 80, 0); c.lineTo(x + 240 + R() * 200, H); c.lineTo(x + 100, H); c.fill(); }
      c.strokeStyle = "rgba(220,245,255,.5)"; for (var b = 0; b < 70; b++) { c.beginPath(); c.arc(R() * W, R() * H, R() * 7 + 1, 0, 6.29); c.stroke(); }
      c.fillStyle = "rgba(3,24,42,.85)"; for (var f = 0; f < 9; f++) { var fx2 = R() * W, fy = H * (.2 + R() * .6), fs = 14 + R() * 26; c.beginPath(); c.ellipse(fx2, fy, fs, fs * .45, 0, 0, 6.29); c.fill(); c.beginPath(); c.moveTo(fx2 + fs * .8, fy); c.lineTo(fx2 + fs * 1.5, fy - fs * .4); c.lineTo(fx2 + fs * 1.5, fy + fs * .4); c.fill(); }
      big(c, "DEEPER.", H * .62, "#F2EDE4", W * .55); small(c, "KEEP TEARING.", H * .62 + 46, "rgba(242,237,228,.7)");
    }
    function snow(c) {
      var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#14101a"); g.addColorStop(1, "#3a1c22"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      var R = rng(3); c.fillStyle = "rgba(255,255,255,.85)"; for (var i = 0; i < 260; i++) { c.beginPath(); c.arc(R() * W, R() * H, R() * 2.4 + .6, 0, 6.29); c.fill(); }
      c.fillStyle = "#f4f1ea"; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H * .86); for (var x = 0; x <= W; x += 40) c.lineTo(x, H * .86 - Math.sin(x / 140) * 14 - 8); c.lineTo(W, H); c.fill();
      var cols = ["#B8323A", "#C6A66A", "#F2EDE4", "#5E8A64"]; for (var l = 0; l < 30; l++) { c.fillStyle = cols[l % 4]; c.beginPath(); c.arc((l + .5) / 30 * W, 42 + Math.sin(l / 30 * Math.PI * 4) * 12, 6, 0, 6.29); c.fill(); }
      big(c, "HAPPY HOLIDAYS.", H * .58, "#F2EDE4", W * .8); small(c, "FROM WEST APADANA. TEAR AGAIN TO START OVER.", H * .58 + 46, "#C6A66A");
    }
    function local(e) { var r = sec.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function resample(pts, step) { var out = [pts[0]]; for (var i = 1; i < pts.length; i++) { var a = out[out.length - 1], b = pts[i]; if (Math.hypot(b.x - a.x, b.y - a.y) >= step) out.push(b); } return out; }
    function band(pts, w) {
      var Lf = [], Rt = [], R = Math.random;
      for (var i = 0; i < pts.length; i++) {
        var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, dd = Math.hypot(dx, dy) || 1, nx = -dy / dd, ny = dx / dd;
        var taper = Math.min(1, Math.min(i, pts.length - 1 - i) / 3 + .35), w1 = (w + (R() - .5) * 22) * taper, w2 = (w + (R() - .5) * 22) * taper;
        Lf.push({ x: pts[i].x + nx * w1, y: pts[i].y + ny * w1 }); Rt.push({ x: pts[i].x - nx * w2, y: pts[i].y - ny * w2 });
      }
      var poly = []; function jag(arr) { for (var i = 0; i < arr.length; i++) { poly.push(arr[i]); if (i < arr.length - 1) poly.push({ x: (arr[i].x + arr[i + 1].x) / 2 + (R() - .5) * 9, y: (arr[i].y + arr[i + 1].y) / 2 + (R() - .5) * 9 }); } }
      jag(Lf); Rt.reverse(); jag(Rt); return poly;
    }
    function polyPath(c, poly, grow) {
      var cx = 0, cy = 0; poly.forEach(function (p) { cx += p.x; cy += p.y; }); cx /= poly.length; cy /= poly.length;
      c.beginPath(); poly.forEach(function (p, i) { var x = p.x, y = p.y; if (grow) { var dx = x - cx, dy = y - cy, dd = Math.hypot(dx, dy) || 1; x += dx / dd * grow; y += dy / dd * grow; } if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.closePath();
    }
    function rip(pts) {
      pts = resample(pts, 14); if (pts.length < 3) return;
      var poly = band(pts, clamp(W / 14, 46, 110)), minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
      poly.forEach(function (p) { minX = Math.min(minX, p.x); minY = Math.min(minY, p.y); maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y); });
      minX -= 12; minY -= 12; maxX += 12; maxY += 12;
      var pc = document.createElement("canvas"), pw = maxX - minX, ph = maxY - minY; pc.width = Math.ceil(pw * d); pc.height = Math.ceil(ph * d);
      var p = pc.getContext("2d"); p.setTransform(d, 0, 0, d, -minX * d, -minY * d);
      p.save(); polyPath(p, poly, 3); p.fillStyle = "#efe9dc"; p.fill(); p.restore();
      p.save(); polyPath(p, poly, 0); p.clip(); p.setTransform(1, 0, 0, 1, -minX * d, -minY * d); p.drawImage(front, 0, 0); p.restore();
      fctx.setTransform(d, 0, 0, d, 0, 0);
      fctx.save(); fctx.globalCompositeOperation = "source-atop"; polyPath(fctx, poly, 5); fctx.fillStyle = "#f3efe6"; fctx.fill(); fctx.restore();
      fctx.save(); fctx.globalCompositeOperation = "destination-out"; polyPath(fctx, poly, 0); fctx.fill(); fctx.restore();
      mctx.setTransform(1 / 8, 0, 0, 1 / 8, 0, 0); polyPath(mctx, poly, 0); mctx.fillStyle = "#000"; mctx.fill();
      var a = pts[0], b = pts[pts.length - 1];
      pieces.push({ c: pc, x: minX, y: minY, w: pw, h: ph, vx: (b.x - a.x) * .01 + (Math.random() - .5) * 2, vy: -3 - Math.random() * 3, r: 0, vr: (Math.random() - .5) * .05, lift: 0 });
      var md = mctx.getImageData(0, 0, mask.width, mask.height).data, n = 0; for (var i = 3; i < md.length; i += 4) if (md[i] > 128) n++;
      if (n / (mask.width * mask.height) > .36) swap();
    }
    function swap() {
      if (swapping) return; swapping = true;
      setTimeout(function () {
        front.style.transition = "transform 1s cubic-bezier(.55,0,.8,.4)"; front.style.transform = "translateY(115%) rotate(" + (Math.random() < .5 ? -9 : 9) + "deg)";
        setTimeout(function () { layer++; front.style.transition = "none"; front.style.transform = ""; paint(fctx, LAYERS[layer % LAYERS.length]); paint(bctx, LAYERS[(layer + 1) % LAYERS.length]); mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.clearRect(0, 0, mask.width, mask.height); swapping = false; }, 1050);
      }, 350);
    }
    function loop() {
      if (!sec.isConnected) return; requestAnimationFrame(loop);
      var r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      xctx.setTransform(d, 0, 0, d, 0, 0); xctx.clearRect(0, 0, W, H);
      if (path && path.length > 1) { xctx.strokeStyle = "rgba(242,237,228,.85)"; xctx.lineWidth = 2; xctx.setLineDash([2, 3]); xctx.beginPath(); path.forEach(function (p, i) { var jx = p.x + (i % 2 ? 2 : -2), jy = p.y + (i % 3 ? 1.5 : -1.5); if (i) xctx.lineTo(jx, jy); else xctx.moveTo(jx, jy); }); xctx.stroke(); xctx.setLineDash([]); }
      for (var i = pieces.length - 1; i >= 0; i--) {
        var P = pieces[i]; P.lift = Math.min(1, P.lift + .08); P.vy += .45; P.x += P.vx; P.y += P.vy; P.r += P.vr;
        xctx.save(); xctx.translate(P.x + P.w / 2, P.y + P.h / 2); xctx.rotate(P.r); var s = 1 + .06 * P.lift; xctx.scale(s, s);
        xctx.shadowColor = "rgba(0,0,0,.55)"; xctx.shadowBlur = 24 * P.lift; xctx.shadowOffsetY = 14 * P.lift; xctx.drawImage(P.c, -P.w / 2, -P.h / 2, P.w, P.h); xctx.restore();
        if (P.y > H + 200) pieces.splice(i, 1);
      }
    }
    sec.addEventListener("pointerdown", function (e) { if (e.target.closest(".wx-ui")) return; path = [local(e)]; });
    sec.addEventListener("pointermove", function (e) { if (!path) return; var p = local(e), a = path[path.length - 1]; if (Math.hypot(p.x - a.x, p.y - a.y) > 5) path.push(p); });
    function end() { if (path && !swapping) { var len = 0; for (var i = 1; i < path.length; i++) len += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y); if (len > 60) rip(path); } path = null; }
    sec.addEventListener("pointerup", end); sec.addEventListener("pointerleave", end); sec.addEventListener("pointercancel", function () { path = null; });
    ui.querySelector("button").onclick = function () { layer = 0; pieces = []; setup(); };
    var ro = new ResizeObserver(function () { setup(); }); ro.observe(sec);
    setup(); requestAnimationFrame(loop);
    return sec;
  }


  function renumber() {
    var map = { "x-grav": "01", "x-peel": "02", "x-name": "03" };
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (!s) return; var b = s.querySelector(".mono b, p b"); if (b && /^0\d$/.test(b.textContent.trim())) b.textContent = map[id]; });
  }
  /* ====================== SCENES v2: each section leaves in its own way (preview: ?exp=1) ====================== */
  function mountScenes() {
    if (document.getElementById("wx-sp")) return;
    var grav = document.getElementById("x-grav"), peel = document.getElementById("x-peel"), name = document.getElementById("x-name"), ask = document.getElementById("xnask"), zh = document.getElementById("wx-zh");
    if (!grav || !peel || !name || !ask || !zh) return;
    var SEG = [["hold", .6], ["fall", 1.1], ["peelIn", .75], ["hold", .6], ["fold", 1.3], ["hold", .6], ["through", 1.05], ["hold", .6], ["iris", 1.1]];
    var TOTAL = SEG.reduce(function (a, s) { return a + s[1]; }, 0), IRIS = SEG[SEG.length - 1][1], H = innerHeight;
    var L = [grav, peel, name, ask];
    L.forEach(function (el, i) {
      el.classList.remove("wx-card"); el.style.position = "sticky"; el.style.top = "0"; el.style.zIndex = String(13 - i);
      if (i) { el.style.marginTop = "-100vh"; el.style.visibility = "hidden"; el.style.boxShadow = "none"; el.style.borderTop = "0"; }
    });
    [].forEach.call(document.querySelectorAll(".wx-pause"), function (p) { p.remove(); });
    ask.style.minHeight = "100vh"; ask.style.boxSizing = "border-box"; ask.style.flexDirection = "column"; ask.style.justifyContent = "center"; ask.style.alignItems = "center";
    var sp = document.createElement("div"); sp.id = "wx-sp"; sp.setAttribute("aria-hidden", "true"); sp.style.pointerEvents = "none";
    ask.parentNode.insertBefore(sp, ask.nextSibling);
    zh.style.position = "relative"; zh.style.zIndex = "9";
    function size() { H = innerHeight; sp.style.height = (TOTAL * H - H) + "px"; zh.style.marginTop = (-IRIS * H) + "px"; zh.dataset.wxLead = String(IRIS * H); if (window.__wxZoomSize) window.__wxZoomSize(); }
    size(); addEventListener("resize", size);
    function prog(nm) { var g0 = sp.getBoundingClientRect().top + scrollY - H, s = (scrollY - g0) / H, a = 0; for (var i = 0; i < SEG.length; i++) { if (SEG[i][0] === nm) return clamp((s - a) / SEG[i][1], 0, 1); a += SEG[i][1]; } return 0; }
    window.__wxAt = function (nm, t) { var g0 = sp.getBoundingClientRect().top + scrollY - H, a = 0; for (var i = 0; i < SEG.length; i++) { if (SEG[i][0] === nm) return g0 + (a + t * SEG[i][1]) * H; a += SEG[i][1]; } return g0; };
    function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

    /* 2 · Gravity: the switch flips on and everything drops out of the frame */
    var sw = grav.querySelector(".xg-sw"), swk = grav.querySelector(".xg-swk"), fallers = [].slice.call(grav.querySelectorAll(".xr-lab,.xg-ctl,.xr-tip,.xg")), R = rng(11);
    var FD = fallers.map(function () { return { d: .14 + R() * .14, r: (R() - .5) * 24 }; }), base = null;
    function fall(t) {
      grav.style.pointerEvents = t > 0 ? "none" : "";
      if (sw) { var f = t <= 0 ? 0 : t < .07 ? -1 : 1; sw.style.boxShadow = t > .05 && t < .2 ? "0 0 0 1px #C6A66A,0 0 24px rgba(198,166,106,.45)" : ""; if (swk) swk.style.translate = f < 0 ? "-14px 0" : ""; }
      if (t <= 0) { base = null; fallers.forEach(function (el) { el.style.translate = ""; el.style.rotate = ""; el._wxY = 0; if (el !== sw && el.dataset) delete el.dataset.wxPull; }); return; }
      if (!base) {
        var moved = [].some.call(grav.querySelectorAll(".xg"), function (el) { var tf = el.style.transform; return tf && tf !== "none"; });
        var re = grav.querySelector("#xg-re"); if (moved && re) re.click();
        base = fallers.map(function (el) { var r = el.getBoundingClientRect(); return { top: r.top, h: r.height }; });
      }
      fallers.forEach(function (el, i) {
        var r0 = el.getBoundingClientRect(), top0 = r0.top - (el._wxY || 0), u = clamp((t - FD[i].d) / (.92 - FD[i].d), 0, 1), dist = H - top0 + r0.height + 160, y = u * u * dist; el._wxY = y;
        el.style.translate = (el.classList.contains("xg-ctl") && t < .2 ? "0" : "0") + " " + y.toFixed(1) + "px"; el.style.rotate = (FD[i].r * u * u).toFixed(1) + "deg";
        el.dataset.wxPull = u > .02 ? "1" : ""; if (u <= .02) delete el.dataset.wxPull;
      });
    }
    /* Peel rises into the empty frame */
    function peelIn(t) { peel.style.translate = t >= 1 ? "" : "0 " + ((1 - ease(t)) * 100).toFixed(2) + "vh"; peel.style.boxShadow = t > 0 && t < 1 ? "0 -30px 80px rgba(0,0,0,.6)" : "none"; }

    /* 3 · Peel: the section folds back from the corner like paper */
    var fc = document.createElement("canvas"); fc.id = "wx-flap"; fc.setAttribute("aria-hidden", "true");
    fc.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:12;pointer-events:none;display:none";
    document.body.appendChild(fc); var fx = fc.getContext("2d");
    function fold(t) {
      if (t <= 0 || t >= 1) { peel.style.clipPath = ""; fc.style.display = "none"; if (t <= 0) peel.style.pointerEvents = ""; return; }
      peel.style.pointerEvents = "none";
      var W = innerWidth, d = Math.min(DPR, 2), k = ease(t) * 1.02, px = k * 2 * W, py = H - k * 2 * H;
      var mx = px / 2, my = (py + H) / 2, nx = -px, ny = H - py, Ln = Math.hypot(nx, ny), ux = nx / Ln, uy = ny / Ln;
      var C = [[0, 0], [W, 0], [W, H], [0, H]], side = function (c) { return (c[0] - mx) * ux + (c[1] - my) * uy; };
      function poly(keep) { var o = []; for (var i = 0; i < 4; i++) { var a = C[i], b = C[(i + 1) % 4], sa = side(a), sb = side(b); if ((sa <= 0) === keep) o.push(a); if ((sa <= 0) !== (sb <= 0)) { var q = sa / (sa - sb); o.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]); } } return o; }
      var kp = poly(true), fp = poly(false);
      peel.style.clipPath = kp.length > 2 ? "polygon(" + kp.map(function (p) { return p[0].toFixed(1) + "px " + p[1].toFixed(1) + "px"; }).join(",") + ")" : "polygon(0 0,0 0,0 0)";
      if (fc.width !== Math.round(W * d) || fc.height !== Math.round(H * d)) { fc.width = Math.round(W * d); fc.height = Math.round(H * d); }
      fc.style.display = "block"; fc.style.opacity = String(1 - sstep(.86, 1, t)); fx.setTransform(d, 0, 0, d, 0, 0); fx.clearRect(0, 0, W, H);
      if (fp.length < 3) return;
      var mir = fp.map(function (c) { var s = side(c); return [c[0] - 2 * s * ux, c[1] - 2 * s * uy]; });
      /* soft shadow the curl casts on the page underneath */
      fx.save(); fx.shadowColor = "rgba(0,0,0,.45)"; fx.shadowBlur = 50; fx.shadowOffsetX = -ux * 18; fx.shadowOffsetY = -uy * 18;
      fx.beginPath(); mir.forEach(function (p, i) { if (i) fx.lineTo(p[0], p[1]); else fx.moveTo(p[0], p[1]); }); fx.closePath();
      var g = fx.createLinearGradient(mx, my, px, py); g.addColorStop(0, "#bdb3a1"); g.addColorStop(.18, "#e9e1d3"); g.addColorStop(.55, "#f6f1e8"); g.addColorStop(1, "#ddd3c3");
      fx.fillStyle = g; fx.fill(); fx.restore();
      /* crease: a fine dark line and a soft shade along the fold */
      fx.save(); fx.beginPath(); mir.forEach(function (p, i) { if (i) fx.lineTo(p[0], p[1]); else fx.moveTo(p[0], p[1]); }); fx.closePath(); fx.clip();
      var g2 = fx.createLinearGradient(mx, my, mx - ux * 70, my - uy * 70); g2.addColorStop(0, "rgba(60,45,25,.28)"); g2.addColorStop(1, "rgba(60,45,25,0)"); fx.fillStyle = g2; fx.fillRect(0, 0, W, H); fx.restore();
      var tx = -uy, ty = ux; fx.strokeStyle = "rgba(255,255,255,.55)"; fx.lineWidth = 1; fx.beginPath(); fx.moveTo(mx - tx * 4000, my - ty * 4000); fx.lineTo(mx + tx * 4000, my + ty * 4000);
      fx.save(); fx.beginPath(); mir.forEach(function (p, i) { if (i) fx.lineTo(p[0], p[1]); else fx.moveTo(p[0], p[1]); }); fx.closePath(); fx.clip(); fx.beginPath(); fx.moveTo(mx - tx * 4000, my - ty * 4000); fx.lineTo(mx + tx * 4000, my + ty * 4000); fx.stroke(); fx.restore();
    }

    /* 4 · Your name: the letters become windows, and you fly through one */
    var ov = null, org = null, smax = 60, fadeEls = [].slice.call(name.querySelectorAll(".xn-lab,#xnform"));
    function offIn(el) { var x = 0, y = 0, e = el; while (e && e !== name) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; }
    function buildOv() {
      var st = name.querySelector("#xnstage"), W = name.clientWidth, Hh = name.clientHeight, d = Math.min(DPR, 2);
      ov = document.createElement("canvas"); ov.id = "wx-thru"; ov.setAttribute("aria-hidden", "true");
      ov.style.cssText = "position:absolute;left:0;top:0;width:" + W + "px;height:" + Hh + "px;z-index:2;pointer-events:none;will-change:transform";
      ov.width = Math.round(W * d); ov.height = Math.round(Hh * d); var x = ov.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0);
      x.fillStyle = st ? (st.style.backgroundColor || st.style.background || getComputedStyle(st).backgroundColor) : "#101010"; x.fillRect(0, 0, W, Hh);
      x.globalCompositeOperation = "destination-out";
      var spans = [].slice.call(name.querySelectorAll(".nm span")), box = [1e9, 1e9, -1e9, -1e9];
      spans.forEach(function (s) {
        var cs = getComputedStyle(s), o = offIn(s); x.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        var tt = s.textContent; if (cs.textTransform === "uppercase") tt = tt.toUpperCase();
        var m = x.measureText(tt), asc = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * .8;
        x.fillText(tt, o[0], o[1] + asc);
        box = [Math.min(box[0], o[0]), Math.min(box[1], o[1]), Math.max(box[2], o[0] + s.offsetWidth), Math.max(box[3], o[1] + s.offsetHeight)];
      });
      name.insertBefore(ov, name.firstChild.nextSibling);
      /* the widest opening inside the letters is where we fly through */
      var img = x.getImageData(0, 0, ov.width, ov.height).data, hole = function (i, j) { if (i < 0 || j < 0 || i >= W || j >= Hh) return false; return img[((Math.round(j * d)) * ov.width + Math.round(i * d)) * 4 + 3] < 40; };
      var best = null, bs = 0, cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2;
      for (var j = Math.max(0, box[1]); j < Math.min(Hh, box[3]); j += 3) for (var i = Math.max(0, box[0]); i < Math.min(W, box[2]); i += 3) {
        if (!hole(i, j)) continue; var e = 1; while (e < 120 && hole(i + e, j) && hole(i - e, j) && hole(i, j + e) && hole(i, j - e)) e++;
        var sc = e - Math.hypot(i - cx, j - cy) * .01; if (sc > bs) { bs = sc; best = [i, j, e]; }
      }
      org = best || [cx, cy, 6]; smax = Math.max(30, Math.hypot(W, Hh) / Math.max(2, org[2]) * 1.6);
      ov.style.transformOrigin = org[0].toFixed(1) + "px " + org[1].toFixed(1) + "px";
    }
    var ink = null;
    function buildInk() {
      var W = name.clientWidth, Hh = name.clientHeight, d = Math.min(DPR, 2);
      ink = document.createElement("canvas"); ink.setAttribute("aria-hidden", "true");
      ink.style.cssText = "position:absolute;left:0;top:0;width:" + W + "px;height:" + Hh + "px;z-index:1;pointer-events:none";
      ink.width = Math.round(W * d); ink.height = Math.round(Hh * d); var x = ink.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0);
      [].forEach.call(name.querySelectorAll(".nm span"), function (s) {
        var cs = getComputedStyle(s), o = offIn(s); x.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily; x.fillStyle = cs.color;
        var tt = s.textContent; if (cs.textTransform === "uppercase") tt = tt.toUpperCase();
        x.fillText(tt, o[0], o[1] + (x.measureText(tt).fontBoundingBoxAscent || parseFloat(cs.fontSize) * .8));
      });
      name.insertBefore(ink, name.firstChild.nextSibling);
    }
    function through(t) {
      var st = name.querySelector("#xnstage");
      var lab = name.querySelector(".xn-lab");
      if (t <= 0) { if (lab && lab._wxC !== undefined) { lab.style.removeProperty("color"); delete lab._wxC; } if (ov) { ov.remove(); ov = null; } if (ink) { ink.remove(); ink = null; } if (st) st.style.visibility = ""; name.style.backgroundColor = ""; fadeEls.forEach(function (e) { e.style.opacity = ""; }); name.style.pointerEvents = ""; return; }
      if (!ov) { buildOv(); buildInk(); if (lab) { lab._wxC = getComputedStyle(lab).color; lab.style.setProperty("color", lab._wxC, "important"); } }
      name.style.pointerEvents = "none"; name.style.backgroundColor = "transparent";
      if (st) st.style.visibility = "hidden";
      ov.style.opacity = String(1 - sstep(.86, 1, t)); ink.style.zIndex = "3"; ink.style.opacity = String(1 - sstep(.03, .16, t));
      fadeEls.forEach(function (e) { e.style.opacity = String(1 - sstep(.08, .4, t)); });
      ov.style.transform = "scale(" + Math.pow(smax, ease(clamp((t - .12) / .88, 0, 1))).toFixed(3) + ")";
    }

    /* 5 · Which one is you? The page clears, a dot appears, the dot opens into Fall in */
    var askKids = [].slice.call(ask.children);
    var ring = document.createElement("div"); ring.id = "wx-iris"; ring.setAttribute("aria-hidden", "true");
    ring.style.cssText = "position:fixed;z-index:11;pointer-events:none;border-radius:50%;display:none";
    document.body.appendChild(ring);
    function iris(t) {
      askKids.forEach(function (c) { c.style.translate = t <= 0 ? "" : "0 " + (-sstep(0, .22, t) * 24).toFixed(1) + "px"; });
      if (t <= .22 || t >= 1) { ask.style.clipPath = ""; ring.style.display = "none"; ask.style.pointerEvents = t <= 0 ? "" : "none"; return; }
      ask.style.pointerEvents = "none";
      var u = (t - .22) / .78, W = innerWidth, cx = W / 2, cy = H / 2, maxR = Math.hypot(W, H) / 2 + 60, r = 5 + (maxR - 5) * Math.pow(ease(u), 1.6);
      ask.style.clipPath = u < .04 ? "" : 'path(evenodd, "M0 0H' + W + "V" + H + 'H0Z M' + (cx - r).toFixed(1) + " " + cy + " a" + r.toFixed(1) + " " + r.toFixed(1) + " 0 1 0 " + (2 * r).toFixed(1) + " 0 a" + r.toFixed(1) + " " + r.toFixed(1) + " 0 1 0 " + (-2 * r).toFixed(1) + ' 0Z")';
      var glow = Math.min(28, r * .5);
      ring.style.display = "block"; ring.style.left = (cx - r) + "px"; ring.style.top = (cy - r) + "px"; ring.style.width = ring.style.height = (2 * r) + "px";
      ring.style.background = u < .04 ? "#C6A66A" : "transparent"; ring.style.border = u < .04 ? "0" : "1.5px solid #C6A66A";
      ring.style.boxShadow = "0 0 " + glow.toFixed(1) + "px rgba(198,166,106,.4)"; ring.style.opacity = String((u < .04 ? sstep(0, .04, u) : 1) * (1 - sstep(.85, 1, u)));
    }

    var NAMES = ["fall", "peelIn", "fold", "through", "iris"], FX = { fall: fall, peelIn: peelIn, fold: fold, through: through, iris: iris }, last = {};
    function tick() {
      if (!sp.isConnected) return; requestAnimationFrame(tick);
      var p = {}; NAMES.forEach(function (n) { p[n] = prog(n); if (p[n] !== last[n]) { FX[n](p[n]); last[n] = p[n]; } });
      grav.style.visibility = p.peelIn >= 1 ? "hidden" : "";
      peel.style.zIndex = p.peelIn > 0 && p.peelIn < 1 ? "14" : "12";
      peel.style.visibility = p.peelIn > 0 && p.fold < 1 ? "" : "hidden";
      name.style.visibility = p.fold > 0 && p.through < 1 ? "" : "hidden";
      ask.style.visibility = p.through > 0 && p.iris < 1 ? "" : "hidden";
      var ka = p.iris > 0 ? 1 - sstep(0, .22, p.iris) : p.through < 1 ? sstep(.74, .96, p.through) : 1;
      if (ka !== last.ka) { askKids.forEach(function (c) { c.style.opacity = ka >= 1 ? "" : ka.toFixed(3); }); [].forEach.call(ask.querySelectorAll("button,a"), function (b) { if (ka < .9) b.dataset.wxPull = "1"; else delete b.dataset.wxPull; }); last.ka = ka; }
    }
    requestAnimationFrame(tick);
  }

  /* ====================== HOLD, THEN SLIDE OVER ====================== */
  function mountCards() {
    if (document.querySelector(".wx-pause")) return;
    var ids = ["x-grav", "x-peel", "x-name"], z = 3;
    ids.forEach(function (id) {
      var el = document.getElementById(id); if (!el) return;
      el.classList.add("wx-card"); el.style.zIndex = String(z++);
      if (id === "x-grav") el.style.borderTop = "0";
      var bg = getComputedStyle(el).backgroundColor; if (!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") el.style.backgroundColor = "#101010";
      var sp = document.createElement("div"); sp.className = "wx-pause"; sp.setAttribute("aria-hidden", "true");
      el.parentNode.insertBefore(sp, el.nextSibling);
    });
    ["xnask", "wx-zh"].forEach(function (id) { var el = document.getElementById(id); if (!el) return; el.style.position = "relative"; el.style.zIndex = String(z++); if (id === "xnask") { el.style.boxShadow = "0 -28px 70px rgba(0,0,0,.55)"; el.style.borderTop = "1px solid rgba(198,166,106,.32)"; } else el.style.backgroundColor = "#101010"; });
  }
  function mount() {
    if (!document.getElementById("wx-css")) { var st = document.createElement("style"); st.id = "wx-css"; st.textContent = CSS; document.head.appendChild(st); }
    try { mountCube(); } catch (e) { console.warn("[wa-exp] cube", e); }
    try { mountCurve2(); } catch (e) { console.warn("[wa-exp] curve2", e); }
    try { mountZoom(); } catch (e) { console.warn("[wa-exp] zoom", e); }
    var scenes = true; try { if (sessionStorage.getItem("waOld") === "1") scenes = false; } catch (e) {}
    try { if (scenes) mountScenes(); else mountCards(); } catch (e) { console.warn("[wa-exp] scenes", e); }
    renumber();
  }
  var pending = false;
  function check() {
    if (pathKey() !== "/experience") return;
    if (!pending && document.getElementById("x-peel") && document.getElementById("x-name") && document.getElementById("xshold") && document.getElementById("x-grav") && !document.getElementById("wx-cb")) {
      pending = true;
      var go = function () { pending = false; mount(); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    }
  }
  setInterval(check, 800); check();
})();
