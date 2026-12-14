/* West Apadana — Experience page extras v2: Black hole (after the curve), Infinite zoom (after Gravity), Rip (before Peel) */
(function () {
  if (typeof window === "undefined" || window.__waExp) return;
  window.__waExp = 1;
  var PREVIEW_ONLY = true; /* set false to show the new sections to every visitor */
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
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function fit(cv, cap) { var r = cv.getBoundingClientRect(), d = Math.min(DPR, cap || 2); cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d)); return { w: r.width, h: r.height, d: d }; }
  function pathKey() { return location.pathname.replace(/\/+$/, "") || "/"; }
  var CSS = [
    "#wx-bhl{position:absolute;inset:0;z-index:2;background:#050505}",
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
    ".wx-out{position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:0;font-family:" + DELA + ";font-size:clamp(34px,7vw,110px);color:#F2EDE4;text-align:center;line-height:.95}",
    "#wx-rip{position:relative;height:100vh;min-height:560px;overflow:hidden;background:#101010;touch-action:pan-y;cursor:grab}",
    "#wx-rip:active{cursor:grabbing}",
    "#wx-rip canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#wx-rip .rf{will-change:transform}",
    "#xopen.wx-fly .xo-l{pointer-events:none!important}"
  ].join("\n");
  function label(num, title) { var d = document.createElement("div"); d.className = "wx-lab"; d.innerHTML = '<p class="n">' + num + '</p><h2>' + title + '</h2>'; return d; }

  /* ====================== INFINITE ZOOM (themed: every dive is a new city and a new site) ====================== */
  var THEMES = [
    { word: "FALL IN", bg: "#101010", ink: "#F2EDE4", dot: "#C6A66A", top: "A WEBSITE INSIDE A WEBSITE", sub: "KEEP SCROLLING. DON'T STOP.", city: "snow" },
    { word: "DEEPER", bg: "#F2EDE4", ink: "#101010", dot: "#8E3B46", top: "LEVEL TWO", sub: "YOU'RE INSIDE THE SCREEN NOW.", city: "neon" },
    { word: "KEEP GOING", bg: "#1b0f3a", ink: "#FFD9F2", dot: "#2EE6E6", top: "LEVEL THREE", sub: "IT'S WEBSITES ALL THE WAY DOWN.", city: "desert" },
    { word: "ALMOST OUT", bg: "#0c3a3a", ink: "#E8FFF8", dot: "#FFB347", top: "LEVEL FOUR", sub: "ONE MORE. MAYBE.", city: "harbor" }
  ];
  function makeZoom(cv) {
    var ctx = cv.getContext("2d"), PW = 1600, PH = 900, L = null, dpr = 1, W = 0, H = 0;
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
    function page(d, t, depth) {
      var T = th(d);
      ctx.fillStyle = T.bg; ctx.fillRect(0, 0, PW, PH);
      ctx.globalAlpha = .22; ctx.strokeStyle = T.ink; ctx.lineWidth = 2; ctx.strokeRect(24, 24, PW - 48, 84); ctx.globalAlpha = 1;
      ctx.fillStyle = T.ink; ctx.font = "400 20px " + MONO; ctx.textBaseline = "middle"; ctx.fillText("NIGHT", 120, 66); ctx.fillText("MENU", PW - 190, 66);
      ctx.strokeStyle = T.ink; ctx.beginPath(); ctx.arc(70, 66, 9, 0, 6.29); ctx.stroke();
      ctx.font = "400 40px " + DELA; ctx.textAlign = "center"; ctx.fillText("WA", PW / 2, 68); ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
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
      if (S.w * q > 2) { ctx.save(); ctx.translate(S.x, S.y); ctx.scale(L.sC, L.sC); page(d + 1, t, depth + 1); ctx.restore(); } else { ctx.fillStyle = th(d + 1).bg; ctx.fillRect(S.x, S.y, S.w, S.h); }
      ctx.restore();
      var sg = ctx.createLinearGradient(S.x, S.y, S.x + S.w, S.y + S.h); sg.addColorStop(0, "rgba(255,255,255,.06)"); sg.addColorStop(.5, "rgba(255,255,255,0)"); ctx.fillStyle = sg; ctx.fillRect(S.x, S.y, S.w, S.h);
    }
    return {
      resize: function () { var s = fit(cv, 1.5); W = s.w; H = s.h; dpr = s.d; layout(); },
      draw: function (P, t) {
        if (!L) return;
        var n = Math.floor(P), f = P - n, Z = Math.pow(1 / L.s, f);
        var base = Math.max(W / PW, H / PH), offX = (W - PW * base) / 2, offY = (H - PH * base) / 2, sc = base * Z * dpr;
        ctx.setTransform(sc, 0, 0, sc, (offX + base * L.cx * (1 - Z)) * dpr, (offY + base * L.cy * (1 - Z)) * dpr);
        page(n, t, 0); ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
    };
  }

  function mountZoom() {
    var grav = document.getElementById("x-grav"); if (!grav || document.getElementById("wx-zh")) return null;
    var hold = document.createElement("div"); hold.id = "wx-zh";
    var sec = document.createElement("section"); sec.id = "wx-zoom"; sec.setAttribute("aria-label", "Infinite zoom"); sec.innerHTML = "<canvas></canvas>";
    var zlab = label("02", "FALL IN.<br>KEEP FALLING."); sec.appendChild(zlab);
    var tip = document.createElement("p"); tip.className = "wx-tip"; sec.appendChild(tip);
    var ui = document.createElement("div"); ui.className = "wx-ui"; ui.style.cssText = "right:clamp(20px,4vw,52px);bottom:22px";
    ui.innerHTML = '<button type="button" data-k>Keep falling</button><button type="button" data-s>Skip ↓</button>'; sec.appendChild(ui);
    var out = document.createElement("div"); out.className = "wx-out"; out.innerHTML = "YOU MADE<br>IT OUT."; sec.appendChild(out);
    hold.appendChild(sec); grav.parentNode.insertBefore(hold, grav.nextSibling);
    var Z = makeZoom(sec.querySelector("canvas")), LEN = 0;
    function size() { LEN = innerHeight * (PHONE ? 3.2 : 4.2); hold.style.height = (innerHeight + LEN) + "px"; Z.resize(); }
    size(); addEventListener("resize", size);
    var keep = false, free = 0, P = 0, t0 = performance.now(), last = t0;
    ui.querySelector("[data-k]").onclick = function () { keep = !keep; free = P; this.textContent = keep ? "Stop falling" : "Keep falling"; };
    ui.querySelector("[data-s]").onclick = function () { var r = hold.getBoundingClientRect(); scrollTo({ top: r.bottom + scrollY - 2, behavior: "smooth" }); };
    function loop(nw) {
      if (!hold.isConnected) return; requestAnimationFrame(loop);
      var dt = Math.min(.05, (nw - last) / 1000); last = nw;
      var r = hold.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
      var dz = innerHeight * .4, target = clamp((-r.top - dz) / (LEN - dz), 0, 1) * 3;
      if (keep) { free += dt * (REDUCE ? 0 : .22); target = free; }
      P += (target - P) * (REDUCE ? 1 : .12);
      var exitA = keep ? 0 : clamp((P - 2.74) / .14, 0, 1);
      Z.draw(keep ? P : Math.min(P, 2.98), (nw - t0) / 1000);
      out.style.opacity = String(exitA); out.style.background = exitA > 0 ? "#101010" : "transparent";
      zlab.style.opacity = String(1 - clamp((P - .08) / .12, 0, 1));
      var depth = Math.floor(P) + 1;
      tip.textContent = P < .15 ? "Scroll to fall into the dot. Every level is a different city, and a different website." : keep ? "Level " + depth + ". You're inside the website inside the website." : "Level " + depth + " of 3. Keep scrolling to climb out.";
    }
    requestAnimationFrame(loop);
    return hold;
  }
  /* ====================== RIP ====================== */
  function mountRip() {
    var peel = document.getElementById("x-peel"); if (!peel || document.getElementById("wx-rip")) return null;
    var sec = document.createElement("section"); sec.id = "wx-rip"; sec.setAttribute("aria-label", "Rip the page");
    sec.innerHTML = '<canvas class="rb"></canvas><canvas class="rf"></canvas><canvas class="rx"></canvas>';
    sec.appendChild(label("03", "RIP."));
    var tip = document.createElement("p"); tip.className = "wx-tip"; tip.textContent = "This page is paper. Grab anywhere and tear it."; sec.appendChild(tip);
    var ui = document.createElement("div"); ui.className = "wx-ui"; ui.style.cssText = "right:clamp(20px,4vw,52px);bottom:22px"; ui.innerHTML = '<button type="button">Start over</button>'; sec.appendChild(ui);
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
      var R = rng(9); c.strokeStyle = "rgba(242,237,228,.06)"; for (var i = 0; i < 18; i++) { c.beginPath(); c.moveTo(0, R() * H); c.lineTo(W, R() * H); c.stroke(); }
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


  /* ====================== BLACK HOLE (after the curve): objects get eaten one by one, then total darkness ====================== */
  var BH_FS = [
    "precision highp float;uniform vec2 res,cen;uniform float size,I,T;",
    "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",
    "float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.1;a*=.5;}return s;}",
    "void main(){",
    " vec2 uv=(gl_FragCoord.xy-cen)/res.y;",
    " if(size<.002||length(uv)>.8*size+.002){gl_FragColor=vec4(0.);return;}",
    " float fov=1./size;vec3 ro=vec3(0.,1.15,-14.);vec3 fw=normalize(-ro),rt=normalize(cross(vec3(0,1,0),fw)),up=cross(fw,rt);",
    " vec3 p=ro,v=normalize(fw+uv.x*rt*fov+uv.y*up*fov);vec3 cr=cross(p,v);float h2=dot(cr,cr);",
    " vec3 col=vec3(0.);float a=0.,rmin=100.;bool hole=false;",
    " for(int i=0;i<200;i++){float r2=dot(p,p),r=sqrt(r2);rmin=min(rmin,r);if(r<1.){hole=true;break;}if(r>40.)break;",
    "  float dt=clamp(.055*r,.025,1.4);vec3 pp=p;v+=-1.5*h2*p/(r2*r2*r)*dt;p+=v*dt;",
    "  if(pp.y*p.y<0.){float t=pp.y/(pp.y-p.y);vec3 q=mix(pp,p,t);float rr=length(q.xz);",
    "   if(rr>2.6&&rr<9.5){float ang=atan(q.z,q.x);float sp=T*1.6/pow(rr,1.5);",
    "    float st=fb(vec2(rr*4.2,ang*5.+sp*6.))*.75+fb(vec2(rr*15.,ang*16.+sp*9.))*.35;",
    "    float edge=smoothstep(2.6,3.1,rr)*smoothstep(9.5,5.,rr);float hot=smoothstep(8.,2.8,rr);float dop=1.+.55*sin(ang+.3);",
    "    vec3 dc=mix(vec3(.78,.62,.38),vec3(1.,.97,.9),hot)*(.45+st)*dop*edge*1.9;float dens=edge*(.55+.45*st);",
    "    col+=(1.-a)*dc*dens;a+=(1.-a)*dens*.85;if(a>.98)break;}}}",
    " float ring=exp(-pow((rmin-1.53)*14.,2.));",
    " if(!hole)col+=(1.-a)*vec3(1.,.95,.84)*ring*.9;",
    " col+=(1.-a)*vec3(.7,.6,.42)*exp(-(rmin-1.4)*1.6)*.12*(hole?0.:1.);",
    " col=(1.-exp(-col*1.25))*I;",
    " float al=max(max(col.r,col.g),col.b);al=max(al,a*I);if(hole)al=1.;",
    " gl_FragColor=vec4(col,al);}"
  ].join("\n");


  function mountHeroBH() {
    var wrap = document.querySelector(".xs-wrap"), open = document.getElementById("xopen"), hold = document.getElementById("xshold"), ring = open && open.querySelector(".xo-ring");
    if (!wrap || !open || !ring || document.getElementById("wx-hbh")) return null;
    if (hold) hold.style.display = "none";
    var spacer = document.createElement("div"); spacer.id = "wx-hbs"; spacer.setAttribute("aria-hidden", "true");
    wrap.insertBefore(spacer, open.nextSibling);
    var lay = document.createElement("div"); lay.id = "wx-hbh"; lay.style.cssText = "position:absolute;inset:0;z-index:40;pointer-events:none";
    lay.innerHTML = '<canvas style="position:absolute;inset:0;width:100%;height:100%;display:block"></canvas><div class="dk" style="position:absolute;inset:0;background:#000;opacity:0"></div>';
    open.appendChild(lay);
    var gc = lay.querySelector("canvas"), dark = lay.querySelector(".dk");
    var gl = gc.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: true }), prog = null, U = {};
    if (gl) {
      try {
        var mk = function (t, src) { var o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
        prog = gl.createProgram(); gl.attachShader(prog, mk(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}")); gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, BH_FS)); gl.linkProgram(prog); gl.useProgram(prog);
        var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        var lc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(lc); gl.vertexAttribPointer(lc, 2, gl.FLOAT, false, 0, 0);
        ["res", "cen", "size", "I", "T"].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
      } catch (e) { console.warn("[wa-exp] hero bh shader", e); prog = null; }
    }
    var items = [], hole = { x: 0, y: 0 }, W = 0, H = 0, gd = 1, LEN = 0;
    var letters = [].slice.call(open.querySelectorAll(".xo-l"));
    var extras = [open.querySelector(".xo-down"), open.querySelector(".xo-tip"), open.querySelector(".xo-k")].filter(Boolean);
    function measure() {
      items.forEach(function (it) { it.el.style.transform = ""; it.el.style.filter = ""; it.el.style.opacity = ""; delete it.el.dataset.wxPull; });
      ring.style.scale = ""; ring.style.opacity = ""; ring.style.filter = "";
      var orc = open.getBoundingClientRect(), rr = ring.getBoundingClientRect();
      hole = { x: rr.left + rr.width / 2 - orc.left, y: rr.top + rr.height / 2 - orc.top };
      var list = [];
      extras.forEach(function (el, i) { list.push({ el: el, start: .05 + i * .045 }); });
      var ls = letters.map(function (el) { var r = el.getBoundingClientRect(); return { el: el, d: Math.abs(r.left + r.width / 2 - orc.left - hole.x) }; }).sort(function (a, b) { return a.d - b.d; });
      ls.forEach(function (o, i) { list.push({ el: o.el, start: .17 + i * .036 }); });
      items = list.map(function (it, i) {
        var r = it.el.getBoundingClientRect(), x = r.left + r.width / 2 - orc.left, y = r.top + r.height / 2 - orc.top;
        return { el: it.el, start: it.start, x: x, y: y, R0: Math.hypot(x - hole.x, y - hole.y), th: Math.atan2(y - hole.y, x - hole.x), spin: (i % 2 ? -1 : 1) * (1.6 + (i % 3) * .5) };
      });
    }
    function size() {
      var s = fit(gc, 1.25); W = s.w; H = s.h; gd = s.d;
      if (gl && prog) { gl.viewport(0, 0, gc.width, gc.height); gl.uniform2f(U.res, gc.width, gc.height); }
      LEN = innerHeight * (PHONE ? 2.1 : 2.6); spacer.style.height = LEN + "px";
      measure();
    }
    size(); addEventListener("resize", size);
    var hdr = document.querySelector(".wa-hdr"), chat = document.querySelector("button.wac-l");
    var chrome = [hdr, chat].filter(Boolean).map(function (el) { return { el: el, xy: null }; });
    function eatChrome(e) {
      chrome.forEach(function (c) {
        var el = c.el;
        if (e <= 0) { if (c.xy) { el.style.transition = "transform .6s cubic-bezier(.2,1.2,.4,1),opacity .4s"; el.style.transform = ""; el.style.opacity = ""; c.xy = null; } return; }
        if (!c.xy) { el.style.transition = "none"; var r = el.getBoundingClientRect(); c.xy = [r.left + r.width / 2, r.top + r.height / 2]; }
        var orc = open.getBoundingClientRect(), hx = orc.left + hole.x, hy = orc.top + hole.y, k = e * e;
        el.style.transform = "translate(" + (hx - c.xy[0]) * k + "px," + (hy - c.xy[1]) * k + "px) scale(" + Math.max(0, 1 - k) + ")";
        el.style.opacity = String(1 - sstep(.6, 1, e));
      });
    }
    var P = 0, t0 = performance.now(), active = false;
    function loop(nw) {
      if (!lay.isConnected) { eatChrome(0); document.documentElement.dataset.waDark = ""; return; }
      requestAnimationFrame(loop);
      var wr = wrap.getBoundingClientRect(), s = -wr.top;
      var leaving = wr.bottom < innerHeight - 2;
      if (wr.bottom < 0) { if (active) { eatChrome(0); document.documentElement.dataset.waDark = ""; active = false; } return; }
      var target = clamp((s - 40) / (LEN + 160), 0, 1);
      P += (target - P) * (REDUCE ? 1 : .12);
      if (P < .002 && target === 0) {
        if (active) { open.classList.remove("wx-fly"); measure(); eatChrome(0); dark.style.opacity = "0"; document.documentElement.dataset.waDark = ""; if (gl && prog) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } active = false; }
        return;
      }
      active = true;
      var t = (nw - t0) / 1000, mn = Math.min(innerWidth, innerHeight);
      var form = sstep(0, .14, P), engulf = sstep(.7, .86, P);
      var rh = mn * (.008 + .06 * form + .035 * sstep(.3, .7, P)) + engulf * Math.hypot(W, H) * .75;
      var I = form * (1 - sstep(.84, .91, P));
      items.forEach(function (it) {
        var u = clamp((P - it.start) / .17, 0, 1), el = it.el;
        if (u <= 0) { if (el.dataset.wxPull) { el.style.transform = ""; el.style.filter = ""; el.style.opacity = ""; delete el.dataset.wxPull; } return; }
        el.dataset.wxPull = "1";
        var e = Math.pow(u, 2.1), R = it.R0 * (1 - e), th = it.th + e * it.spin;
        var tx = hole.x + Math.cos(th) * R - it.x, ty = hole.y + Math.sin(th) * R * (1 - .2 * e) - it.y;
        var str = 1 + 2.2 * e * e, sq = Math.max(.04, 1 - .9 * e), sc = 1 - .6 * e;
        el.style.transform = "translate(" + tx + "px," + ty + "px) rotate(" + th + "rad) scale(" + (str * sc) + "," + (sq * sc) + ") rotate(" + (-th + e * it.spin * .6) + "rad)";
        el.style.filter = e > .02 ? "drop-shadow(0 0 " + (4 + 18 * e) + "px rgba(242,222,178," + (.85 * e) + "))" : "";
        el.style.opacity = String(1 - sstep(.78, 1, e));
      });
      var ru = sstep(.5, .8, P);
      ring.style.scale = String(Math.max(.001, 1 - .97 * Math.pow(ru, 1.6)));
      ring.style.opacity = String(1 - sstep(.62, .82, P));
      ring.style.filter = ru > .02 ? "brightness(" + (1 + ru * 1.2) + ")" : "";
      if (gl && prog) {
        gl.uniform2f(U.cen, hole.x * gd, (H - hole.y) * gd); gl.uniform1f(U.size, (rh * gd) / (.186 * gc.height)); gl.uniform1f(U.I, I); gl.uniform1f(U.T, t);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      dark.style.opacity = String(sstep(.87, .92, P));
      eatChrome(leaving ? 0 : sstep(.6, .74, P));
      open.classList.toggle("wx-fly", P > .15);
      document.documentElement.dataset.waDark = P > .7 && open.getBoundingClientRect().bottom > 80 ? "1" : "";
    }
    requestAnimationFrame(loop);
    return lay;
  }

  function renumber() {
    var map = { "x-grav": "01", "x-peel": "04", "x-name": "05" };
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (!s) return; var b = s.querySelector(".mono b, p b"); if (b && /^0\d$/.test(b.textContent.trim())) b.textContent = map[id]; });
  }
  function mount() {
    if (!document.getElementById("wx-css")) { var st = document.createElement("style"); st.id = "wx-css"; st.textContent = CSS; document.head.appendChild(st); }
    try { mountHeroBH(); } catch (e) { console.warn("[wa-exp] bh", e); }
    try { mountZoom(); } catch (e) { console.warn("[wa-exp] zoom", e); }
    try { mountRip(); } catch (e) { console.warn("[wa-exp] rip", e); }
    renumber();
  }
  var pending = false;
  function check() {
    if (pathKey() !== "/experience") return;
    if (!pending && document.getElementById("x-peel") && document.getElementById("x-name") && document.getElementById("xshold") && document.getElementById("x-grav") && !document.getElementById("wx-hbh")) {
      pending = true;
      var go = function () { pending = false; mount(); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    }
  }
  setInterval(check, 800); check();
})();
