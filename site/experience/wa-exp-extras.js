/* West Apadana — Experience page extras: Infinite zoom, Rip, Black hole (+ holiday touches inside them) */
(function () {
  if (typeof window === "undefined" || window.__waExp) return;
  window.__waExp = 1;
  var PREVIEW_ONLY = true; /* set false to show the new sections to every visitor */
  try { var q = new URLSearchParams(location.search).get("exp"); if (q === "1") sessionStorage.setItem("waExp", "1"); if (q === "0") sessionStorage.removeItem("waExp"); } catch (e) {}
  var on = false; try { on = sessionStorage.getItem("waExp") === "1"; } catch (e) {}
  if (PREVIEW_ONLY && !on) return;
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
  function fit(cv, cap) { var r = cv.getBoundingClientRect(), d = Math.min(DPR, cap || 2); cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d)); return { w: r.width, h: r.height, d: d }; }
  function pathKey() { return location.pathname.replace(/\/+$/, "") || "/"; }

  var CSS = [
    "#wx-zoom{position:absolute;inset:0;z-index:2;background:#101010;touch-action:pan-y}",
    "#wx-zoom canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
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
    "#wx-bhh{position:relative}",
    "#wx-bh{position:sticky;top:0;height:100vh;overflow:hidden;background:#000}",
    "#wx-bh canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#x-name.wx-born .wx-pop{animation:wxPop 1.1s cubic-bezier(.2,1.4,.4,1) both}",
    "@keyframes wxPop{from{opacity:0;transform:scale(.15) rotate(-18deg)}to{opacity:1;transform:none}}",
    "@media (prefers-reduced-motion:reduce){#x-name.wx-born .wx-pop{animation:none}}"
  ].join("\n");

  function label(num, title) { var d = document.createElement("div"); d.className = "wx-lab"; d.innerHTML = '<p class="n">' + num + '</p><h2>' + title + '</h2>'; return d; }

  /* ====================== INFINITE ZOOM ====================== */
  function makeZoom(cv) {
    var ctx = cv.getContext("2d"), PW = 1600, PH = 900, L = null;
    var R = rng(7), bld = [], stars = [], flakes = [];
    for (var i = 0; i < 160; i++) stars.push([R() * 1600, R() * 420, R() * 1.4 + .3, R()]);
    for (var i = 0; i < 140; i++) flakes.push([R() * 1600, R() * 900, R() * 2 + .8, R() * 30 + 22, R() * 6]);
    var x = -60;
    while (x < 1660) {
      var w = 70 + R() * 120, h = 220 + R() * 380; if (x > 650 && x < 850) { x = 690; w = 220; h = 520; }
      var win = []; for (var g = 0; g < 192; g++) win.push(R());
      bld.push({ x: x, w: w, h: h, c: R() < .5 ? "#0c1220" : "#101a2e", win: win }); x += w + 4 + R() * 10;
    }
    function layout() {
      var c = document.createElement("canvas").getContext("2d"), fs = 230;
      c.font = "400 " + fs + "px " + DELA; var m = c.measureText("EXPERIENCE").width;
      fs = fs * 1180 / m; c.font = "400 " + fs + "px " + DELA; m = c.measureText("EXPERIENCE").width;
      var bx = 110, by = 620, r = fs * .17, dot = { x: bx + m + r + fs * .06, y: by - r, r: r };
      var sA = 2 * r / PH, cityX = dot.x - r * 16 / 9, cityY = dot.y - r;
      var win = { x: 752, y: 423, w: 96, h: 54 }, sB = win.w / PW, scr = { x: 560, y: 286, w: 480, h: 270 }, sC = scr.w / PW, s = sA * sB * sC;
      var ox = cityX + sA * (win.x + sB * scr.x), oy = cityY + sA * (win.y + sB * scr.y);
      L = { fs: fs, bx: bx, by: by, dot: dot, sA: sA, cityX: cityX, cityY: cityY, win: win, sB: sB, scr: scr, sC: sC, s: s, cx: ox / (1 - s), cy: oy / (1 - s) };
    }
    function k() { var m = ctx.getTransform(); return Math.hypot(m.a, m.b) / dpr; }
    var dpr = 1;
    function page(d, t) {
      ctx.fillStyle = "#101010"; ctx.fillRect(0, 0, PW, PH);
      ctx.strokeStyle = "rgba(242,237,228,.2)"; ctx.lineWidth = 2; ctx.strokeRect(24, 24, PW - 48, 84);
      ctx.fillStyle = "#F2EDE4"; ctx.font = "400 20px " + MONO; ctx.textBaseline = "middle"; ctx.fillText("NIGHT", 120, 66); ctx.fillText("MENU", PW - 190, 66);
      ctx.strokeStyle = "#F2EDE4"; ctx.beginPath(); ctx.arc(70, 66, 9, 0, 6.29); ctx.stroke();
      ctx.font = "400 40px " + DELA; ctx.textAlign = "center"; ctx.fillText("WA", PW / 2, 68); ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.font = "400 " + L.fs * .3 + "px " + DELA; ctx.fillText("FEEL THE", L.bx, L.by - L.fs * .92);
      ctx.font = "400 " + L.fs + "px " + DELA; ctx.fillText("EXPERIENCE", L.bx, L.by);
      ctx.font = "400 18px " + MONO; ctx.fillStyle = "rgba(242,237,228,.55)"; ctx.fillText("CLICK EVERY LETTER. EACH ONE HIDES A WORLD.", L.bx, L.by + 70);
      var D = L.dot, q = k();
      ctx.save(); ctx.beginPath(); ctx.arc(D.x, D.y, D.r, 0, 6.2832); ctx.clip();
      if (d < 6 && D.r * 2 * q > 3) {
        ctx.save(); ctx.translate(L.cityX, L.cityY); ctx.scale(L.sA, L.sA); city(d, t); ctx.restore();
        var a = clamp((D.r * 2 * q - 40) / 260, 0, 1); ctx.fillStyle = "rgba(198,166,106," + (1 - a) + ")"; ctx.fillRect(D.x - D.r, D.y - D.r, D.r * 2, D.r * 2);
      } else { ctx.fillStyle = "#C6A66A"; ctx.fillRect(D.x - D.r, D.y - D.r, D.r * 2, D.r * 2); }
      ctx.restore();
      var gl = ctx.createRadialGradient(D.x, D.y, D.r * .9, D.x, D.y, D.r * 1.6); gl.addColorStop(0, "rgba(198,166,106,.5)"); gl.addColorStop(1, "rgba(198,166,106,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(D.x, D.y, D.r * 1.6, 0, 6.2832); ctx.arc(D.x, D.y, D.r, 0, 6.2832, true); ctx.fill();
    }
    function city(d, t) {
      var g = ctx.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, "#050813"); g.addColorStop(.6, "#16203a"); g.addColorStop(1, "#2a2f4a"); ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
      for (var i = 0; i < stars.length; i++) { var s = stars[i]; ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * .8 + s[3] * 9)); ctx.fillStyle = "#fff"; ctx.fillRect(s[0], s[1], s[2], s[2]); }
      ctx.globalAlpha = 1;
      var mg = ctx.createRadialGradient(1290, 170, 20, 1290, 170, 160); mg.addColorStop(0, "rgba(255,240,210,.35)"); mg.addColorStop(1, "rgba(255,240,210,0)"); ctx.fillStyle = mg; ctx.fillRect(1100, 0, 400, 360);
      ctx.fillStyle = "#f4ead2"; ctx.beginPath(); ctx.arc(1290, 170, 46, 0, 6.29); ctx.fill();
      for (var b = 0; b < bld.length; b++) {
        var B = bld[b], top = PH - B.h; ctx.fillStyle = B.c; ctx.fillRect(B.x, top, B.w, B.h);
        var cols = Math.max(2, Math.min(8, Math.floor(B.w / 26))), cw = B.w / cols;
        for (var gy = 0; gy < 22; gy++) for (var gx = 0; gx < cols; gx++) { var v = B.win[gy * 8 + gx], wy = top + 22 + gy * 26; if (wy > PH - 30) continue; if (v > .55) { ctx.fillStyle = v > .9 ? "rgba(255,214,150,.95)" : "rgba(255,196,120," + (.35 + v * .4) + ")"; ctx.fillRect(B.x + gx * cw + 6, wy, cw - 12, 12); } }
      }
      var Wn = L.win; ctx.fillStyle = "#0a0f1c"; ctx.fillRect(Wn.x - 14, Wn.y - 14, Wn.w + 28, Wn.h + 28);
      var wg = ctx.createRadialGradient(Wn.x + 48, Wn.y + 27, 10, Wn.x + 48, Wn.y + 27, 120); wg.addColorStop(0, "rgba(255,190,110,.45)"); wg.addColorStop(1, "rgba(255,190,110,0)"); ctx.fillStyle = wg; ctx.fillRect(Wn.x - 120, Wn.y - 120, Wn.w + 240, Wn.h + 240);
      var q = k(); ctx.save(); ctx.beginPath(); ctx.rect(Wn.x, Wn.y, Wn.w, Wn.h); ctx.clip();
      if (Wn.w * q > 3) { ctx.save(); ctx.translate(Wn.x, Wn.y); ctx.scale(L.sB, L.sB); room(d, t); ctx.restore(); } else { ctx.fillStyle = "#ffcf8a"; ctx.fillRect(Wn.x, Wn.y, Wn.w, Wn.h); }
      ctx.restore(); ctx.strokeStyle = "#0a0f1c"; ctx.lineWidth = 3; ctx.strokeRect(Wn.x, Wn.y, Wn.w, Wn.h);
      if (SEASON) {
        ctx.fillStyle = "#e9eef7"; ctx.fillRect(0, PH - 26, PW, 26); ctx.fillStyle = "rgba(255,255,255,.9)";
        for (var f = 0; f < flakes.length; f++) { var F = flakes[f], fy = (F[1] + t * F[3]) % PH, fx = F[0] + Math.sin(t + F[4]) * 14; ctx.beginPath(); ctx.arc(fx, fy, F[2], 0, 6.29); ctx.fill(); }
      }
    }
    function room(d, t) {
      var g = ctx.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, "#3b2417"); g.addColorStop(1, "#1a0f09"); ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
      var lg = ctx.createRadialGradient(1300, 380, 20, 1300, 380, 520); lg.addColorStop(0, "rgba(255,190,110,.45)"); lg.addColorStop(1, "rgba(255,190,110,0)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, PW, PH);
      var cols = ["#B8323A", "#C6A66A", "#F2EDE4", "#5E8A64"];
      if (SEASON) {
        ctx.strokeStyle = "rgba(60,40,25,.9)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 70); for (var i = 0; i <= 16; i++) ctx.quadraticCurveTo(i * 100 + 50, 110, i * 100 + 100, 70); ctx.stroke();
        for (var i = 0; i < 32; i++) { var lx = i * 50 + 25, ly = 70 + 18 * Math.sin((lx % 100) / 100 * Math.PI); ctx.globalAlpha = .55 + .45 * Math.abs(Math.sin(t * 2 + i)); ctx.fillStyle = cols[i % 4]; ctx.beginPath(); ctx.arc(lx, ly + 10, 7, 0, 6.29); ctx.fill(); }
        ctx.globalAlpha = 1; ctx.fillStyle = "#2f4a36";
        for (var j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(250, 250 + j * 70); ctx.lineTo(180 - j * 35, 360 + j * 80); ctx.lineTo(320 + j * 35, 360 + j * 80); ctx.fill(); }
        ctx.fillStyle = "#4a2e1a"; ctx.fillRect(235, 600, 30, 40); ctx.fillStyle = "#C6A66A"; ctx.beginPath(); ctx.arc(250, 245, 14, 0, 6.29); ctx.fill();
        for (var o = 0; o < 14; o++) { ctx.fillStyle = cols[o % 4]; ctx.beginPath(); ctx.arc(170 + (o * 53) % 170, 330 + (o * 37) % 260, 8, 0, 6.29); ctx.fill(); }
      } else {
        ctx.fillStyle = "#6b4a33"; ctx.fillRect(220, 540, 70, 100); ctx.fillStyle = "#3f5a42";
        for (var p = 0; p < 7; p++) { ctx.beginPath(); ctx.ellipse(255 + Math.cos(p) * 40, 470 - p * 18, 26, 70, p - 3, 0, 6.29); ctx.fill(); }
      }
      ctx.fillStyle = "#5a3a22"; ctx.fillRect(0, 640, PW, 260); ctx.fillStyle = "#6b4529"; ctx.fillRect(0, 640, PW, 14);
      var S = L.scr; ctx.fillStyle = "#151515"; ctx.fillRect(S.x - 18, S.y - 18, S.w + 36, S.h + 36);
      ctx.fillStyle = "#2a2a2a"; ctx.beginPath(); ctx.moveTo(S.x - 60, 660); ctx.lineTo(S.x + S.w + 60, 660); ctx.lineTo(S.x + S.w + 20, S.y + S.h + 18); ctx.lineTo(S.x - 20, S.y + S.h + 18); ctx.fill();
      ctx.fillStyle = "#e8dcc6"; ctx.fillRect(1180, 560, 70, 80); ctx.fillStyle = "#8E3B46"; ctx.fillRect(1180, 580, 70, 16);
      var q = k(); ctx.save(); ctx.beginPath(); ctx.rect(S.x, S.y, S.w, S.h); ctx.clip();
      if (S.w * q > 2) { ctx.save(); ctx.translate(S.x, S.y); ctx.scale(L.sC, L.sC); page(d + 1, t); ctx.restore(); } else { ctx.fillStyle = "#101010"; ctx.fillRect(S.x, S.y, S.w, S.h); }
      ctx.restore();
      var sg = ctx.createLinearGradient(S.x, S.y, S.x + S.w, S.y + S.h); sg.addColorStop(0, "rgba(255,255,255,.06)"); sg.addColorStop(.5, "rgba(255,255,255,0)"); ctx.fillStyle = sg; ctx.fillRect(S.x, S.y, S.w, S.h);
    }
    var W = 0, H = 0;
    return {
      resize: function () { var s = fit(cv, 1.5); W = s.w; H = s.h; dpr = s.d; layout(); },
      draw: function (P, t) {
        if (!L) return;
        var f = P - Math.floor(P), Z = Math.pow(1 / L.s, f);
        var base = Math.max(W / PW, H / PH), offX = (W - PW * base) / 2, offY = (H - PH * base) / 2, sc = base * Z * dpr;
        ctx.setTransform(sc, 0, 0, sc, (offX + base * L.cx * (1 - Z)) * dpr, (offY + base * L.cy * (1 - Z)) * dpr);
        page(0, t); ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
    };
  }

  function mountZoom() {
    var light = document.getElementById("x-light"), hold = document.getElementById("xshold"), grav = document.getElementById("x-grav");
    if (!light || !hold || document.getElementById("wx-zoom")) return null;
    [].forEach.call(light.children, function (ch) { if (!ch.classList.contains("xs-cv")) ch.style.visibility = "hidden"; });
    var band = light.querySelector(".xs-cv"); if (band) { band.style.zIndex = "6"; band.style.position = band.style.position || "absolute"; }
    var lay = document.createElement("div"); lay.id = "wx-zoom";
    lay.innerHTML = '<canvas></canvas>';
    var zlab = label("01", "FALL IN.<br>KEEP FALLING."); lay.appendChild(zlab);
    var tip = document.createElement("p"); tip.className = "wx-tip"; tip.textContent = "Scroll to fall into the gold dot. It goes deeper than you think."; lay.appendChild(tip);
    var ui = document.createElement("div"); ui.className = "wx-ui"; ui.style.cssText = "right:clamp(20px,4vw,52px);bottom:22px";
    ui.innerHTML = '<button type="button" data-k>Keep falling</button><button type="button" data-s>Skip ↓</button>'; lay.appendChild(ui);
    var out = document.createElement("div"); out.className = "wx-out"; out.innerHTML = "YOU MADE<br>IT OUT."; lay.appendChild(out);
    light.appendChild(lay);
    var Z = makeZoom(lay.querySelector("canvas"));
    var LEN = 0, base0 = 0;
    function size() {
      LEN = innerHeight * (PHONE ? 3.2 : 4.5);
      if (!hold.dataset.wxH) hold.dataset.wxH = String(hold.getBoundingClientRect().height);
      base0 = +hold.dataset.wxH;
      hold.style.height = (base0 + LEN) + "px";
      Z.resize();
    }
    size(); addEventListener("resize", size);
    var keep = false, free = 0, P = 0, t0 = performance.now(), last = t0;
    var gbg = grav ? getComputedStyle(grav).backgroundColor : "#F2EDE4";
    ui.querySelector("[data-k]").onclick = function () { keep = !keep; free = P; this.textContent = keep ? "Stop falling" : "Keep falling"; };
    ui.querySelector("[data-s]").onclick = function () { if (grav) scrollTo({ top: grav.getBoundingClientRect().top + scrollY, behavior: "smooth" }); };
    function loop(nw) {
      if (!lay.isConnected) return;
      requestAnimationFrame(loop);
      var dt = Math.min(.05, (nw - last) / 1000); last = nw;
      var r = hold.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      var sc = clamp((-r.top - 120) / (LEN - innerHeight * .2), 0, 1);
      var target = sc * 3;
      if (keep) { free += dt * (REDUCE ? 0 : .22); target = free; }
      P += (target - P) * (REDUCE ? 1 : .12);
      var exitA = keep ? 0 : clamp((P - 2.78) / .2, 0, 1);
      Z.draw(keep ? P : Math.min(P, 2.98), (nw - t0) / 1000);
      out.style.opacity = String(exitA); out.style.background = exitA > 0 ? gbg : "transparent";
      out.style.color = /242, 237, 228|255, 255, 255/.test(gbg) ? "#101010" : "#F2EDE4";
      zlab.style.opacity = String(1 - clamp((P - .08) / .12, 0, 1));
      var depth = Math.floor(P) + 1;
      tip.textContent = P < .15 ? "Scroll to fall into the gold dot. It goes deeper than you think." : keep ? "Depth " + depth + ". You're inside the website inside the website." : "Depth " + depth + " of 3. Keep scrolling to climb out.";
    }
    requestAnimationFrame(loop);
    return lay;
  }

  /* ====================== RIP ====================== */
  function mountRip() {
    var peel = document.getElementById("x-peel"); if (!peel || document.getElementById("wx-rip")) return null;
    var sec = document.createElement("section"); sec.id = "wx-rip"; sec.setAttribute("aria-label", "Rip the page");
    sec.innerHTML = '<canvas class="rb"></canvas><canvas class="rf"></canvas><canvas class="rx"></canvas>';
    sec.appendChild(label("04", "RIP."));
    var tip = document.createElement("p"); tip.className = "wx-tip"; tip.textContent = "This page is paper. Grab anywhere and tear it."; sec.appendChild(tip);
    var ui = document.createElement("div"); ui.className = "wx-ui"; ui.style.cssText = "right:clamp(20px,4vw,52px);bottom:22px"; ui.innerHTML = '<button type="button">Start over</button>'; sec.appendChild(ui);
    peel.parentNode.insertBefore(sec, peel.nextSibling);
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

  /* ====================== BLACK HOLE ====================== */
  var VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = [
    "precision highp float;varying vec2 v;uniform sampler2D tex;uniform vec2 res;uniform float P,T;",
    "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",
    "float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}",
    "void main(){",
    " float asp=res.x/res.y;vec2 c=vec2(.5,.52);vec2 d=(v-c)*vec2(asp,1.);float r=length(d);float an=atan(d.y,d.x);",
    " float form=smoothstep(0.,.16,P);float pull=smoothstep(.1,.74,P);float coll=smoothstep(.74,.86,P);",
    " float rs=(.015+.085*form)*(1.-.92*coll);",
    " float sr=r*mix(1.,1.+9.*pull*pull,exp(-r*1.7))+rs*rs*1.4/max(r,.001);",
    " float sw=pull*(1.6/(r*5.+.25))+pull*T*.35+form*.25*rs/max(r,.01);",
    " vec2 sd=vec2(cos(an+sw),sin(an+sw))*sr;vec2 uv=c+sd/vec2(asp,1.);",
    " vec3 col=vec3(0.);",
    " vec2 sp=v*res/2.5;float st=step(.996,h(floor(sp)))*(.5+.5*sin(T*2.+h(floor(sp)+3.)*40.));col+=vec3(st)*(.25+.75*pull);",
    " if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 t=texture2D(tex,vec2(uv.x,1.-uv.y));float fade=1.-coll;float red=smoothstep(rs*4.,rs*1.,r)*pull;vec3 tc=mix(t.rgb,t.rgb*vec3(1.2,.55,.3),red);col=mix(col,tc,fade);}",
    " vec2 q=d;float ca=cos(.32),sa=sin(.32);q=vec2(ca*q.x-sa*q.y,sa*q.x+ca*q.y);q.y/=.27;float qr=length(q);float qa=atan(q.y,q.x);",
    " float disk=smoothstep(rs*1.25,rs*1.6,qr)*smoothstep(rs*5.5,rs*2.,qr);",
    " float tur=fb(vec2(qr*18./max(rs,.01)*.05-T*.6,qa*3.+T*1.4+qr*30.));",
    " float dop=1.+.65*cos(qa+1.2);float temp=smoothstep(rs*4.5,rs*1.3,qr);",
    " vec3 dc=mix(vec3(.75,.18,.08),mix(vec3(1.,.62,.25),vec3(1.,.95,.85),temp),temp);",
    " float dI=disk*(.35+tur*1.1)*dop*form*(1.-coll*.85);",
    " float ring=exp(-pow((r-rs*1.55)/(rs*.12+.0005),2.))*form*(1.-coll*.8)*.9;",
    " float arc=exp(-pow((r-rs*1.9)/(rs*.22+.001),2.))*smoothstep(0.,.25,d.y*-1.+rs)*.55*form*(1.-coll);",
    " col+=dc*dI*1.6+vec3(1.,.85,.6)*ring+vec3(1.,.7,.4)*arc*(.6+.4*tur);",
    " col+=vec3(1.,.6,.3)*exp(-r/(rs*2.5+.001))*.35*form*(1.-coll);",
    " col*=smoothstep(rs*.98,rs*1.04,r);",
    " float boom=smoothstep(.86,.9,P)*(1.-smoothstep(.9,.97,P));float wave=exp(-pow((r-(P-.86)*7.)/.04,2.))*smoothstep(.86,.88,P)*(1.-smoothstep(.95,1.,P));",
    " col+=vec3(1.)*boom*.9+vec3(1.,.85,.6)*wave;",
    " gl_FragColor=vec4(col,1.);}"
  ].join("\n");

  function mountBH() {
    var name = document.getElementById("x-name"), rip = document.getElementById("wx-rip");
    if (!name || document.getElementById("wx-bhh")) return null;
    var hold = document.createElement("div"); hold.id = "wx-bhh";
    var sec = document.createElement("section"); sec.id = "wx-bh"; sec.setAttribute("aria-label", "Black hole");
    sec.innerHTML = "<canvas></canvas>";
    var lab = label("05", "EVERYTHING<br>GOES IN."); sec.appendChild(lab);
    var tip = document.createElement("p"); tip.className = "wx-tip"; tip.textContent = "Keep scrolling. Nothing escapes."; sec.appendChild(tip);
    var fadeOut = document.createElement("div"); fadeOut.style.cssText = "position:absolute;inset:0;z-index:4;pointer-events:none;opacity:0"; sec.appendChild(fadeOut);
    hold.appendChild(sec); name.parentNode.insertBefore(hold, name);
    var cv = sec.querySelector("canvas"), gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) { hold.remove(); return null; }
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uRes = gl.getUniformLocation(pr, "res"), uP = gl.getUniformLocation(pr, "P"), uT = gl.getUniformLocation(pr, "T");
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var src = document.createElement("canvas"), W = 0, H = 0, LEN = 0;
    function collage() {
      var d = Math.min(DPR, 1.5); src.width = Math.round(W * d); src.height = Math.round(H * d);
      var c = src.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
      c.fillStyle = "#101010"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(242,237,228,.08)"; for (var x = 0; x < W; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (var y = 0; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      var fs = Math.min(W * .14, H * .26); c.font = "400 " + fs + "px " + DELA; c.fillStyle = "#F2EDE4"; c.textBaseline = "alphabetic";
      var tw = c.measureText("EXPERIENCE").width, sc = Math.min(1, W * .86 / tw); c.font = "400 " + fs * sc + "px " + DELA; tw = c.measureText("EXPERIENCE").width;
      c.fillText("EXPERIENCE", (W - tw) / 2, H * .5 + fs * sc * .35);
      c.fillStyle = "#C6A66A"; c.font = "400 " + clamp(W / 70, 11, 16) + "px " + MONO; c.fillText("FEEL THE", (W - tw) / 2, H * .5 - fs * sc * .55);
      var words = ["WORK", "SERVICES", "ABOUT", "CONTACT", "MADE", "TO", "MOVE."], R = rng(4);
      c.font = "400 " + clamp(W / 45, 14, 28) + "px " + DELA;
      words.forEach(function (w, i) { var top = i % 2 === 0, x = top ? W * (.5 + R() * .38) : W * (.06 + R() * .5), y = H * (top ? .16 + R() * .14 : .8 + R() * .1); c.save(); c.translate(x, y); c.rotate((R() - .5) * .5); var m = c.measureText(w).width; c.fillStyle = i % 3 ? "#F2EDE4" : "#C6A66A"; c.fillRect(-14, -34, m + 28, 48); c.fillStyle = "#101010"; c.fillText(w, 0, 0); c.restore(); });
      var cx = W * .72, cy = H * .7, cw = Math.min(W * .26, 380), ch = cw * .55;
      c.save(); c.translate(cx, cy); c.rotate(-.06); c.fillStyle = "#1d1810"; c.fillRect(0, 0, cw, ch); c.strokeStyle = "#C6A66A"; c.strokeRect(0, 0, cw, ch);
      c.fillStyle = "#C6A66A"; c.font = "italic 400 " + cw * .09 + "px Georgia,serif"; c.fillText("Made to be", cw * .08, ch * .45); c.fillText("remembered.", cw * .08, ch * .65); c.restore();
      c.fillStyle = "#F2EDE4"; c.beginPath(); c.arc(W * .14, H * .62, Math.min(W, H) * .05, 0, 6.29); c.fill();
      var lg = c.createRadialGradient(W * .14, H * .62, 4, W * .14, H * .62, Math.min(W, H) * .2); lg.addColorStop(0, "rgba(255,200,120,.55)"); lg.addColorStop(1, "rgba(255,200,120,0)"); c.fillStyle = lg; c.fillRect(0, 0, W, H);
      c.fillStyle = "#F2EDE4"; c.beginPath(); c.arc(W - 60, H - 60, 26, 0, 6.29); c.fill(); c.fillStyle = "#101010"; c.beginPath(); c.arc(W - 60, H - 60, 19, 0, 6.29); c.fill();
      c.fillStyle = "#F2EDE4"; c.font = "400 12px " + DELA; c.textAlign = "center"; c.fillText("WA", W - 60, H - 56); c.textAlign = "left";
      if (SEASON) { var cols = ["#B8323A", "#C6A66A", "#F2EDE4", "#5E8A64"]; for (var l = 0; l < 26; l++) { c.fillStyle = cols[l % 4]; c.beginPath(); c.arc((l + .5) / 26 * W, 18 + Math.sin(l / 26 * Math.PI * 4) * 8, 5, 0, 6.29); c.fill(); } }
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    }
    function size() {
      var s = fit(cv, 1.25); W = s.w; H = s.h; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uRes, cv.width, cv.height);
      LEN = innerHeight * (PHONE ? 2.2 : 2.8); hold.style.height = (innerHeight + LEN) + "px"; collage();
    }
    size(); addEventListener("resize", size);
    function solidBg(el) { var q = [el].concat([].slice.call(el.querySelectorAll("*")).slice(0, 60)); for (var i = 0; i < q.length; i++) { var b = getComputedStyle(q[i]).backgroundColor, m = b.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > .9)) { var r = q[i].getBoundingClientRect(); if (r.width > innerWidth * .8) return b; } } return "#F2EDE4"; }
    var born = false, t0 = performance.now(), P = 0;
    var pops = [].slice.call(name.querySelectorAll("h2, .mono, input, button, [class*='stage'], [class*='word']")).slice(0, 12);
    pops.forEach(function (e, i) { e.classList.add("wx-pop"); e.style.animationDelay = (i * .06) + "s"; });
    function loop(nw) {
      if (!hold.isConnected) return; requestAnimationFrame(loop);
      var r = hold.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
      var target = clamp(-r.top / LEN, 0, 1); P += (target - P) * (REDUCE ? 1 : .1);
      gl.uniform1f(uP, P); gl.uniform1f(uT, (nw - t0) / 1000); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      var o = clamp((P - .93) / .06, 0, 1); if (o > 0 && !fadeOut.dataset.c) { fadeOut.style.background = solidBg(name); fadeOut.dataset.c = "1"; } if (o === 0) fadeOut.dataset.c = ""; fadeOut.style.opacity = String(o);
      lab.style.opacity = String(1 - clamp((P - .1) / .15, 0, 1)); tip.style.opacity = String(1 - clamp((P - .6) / .1, 0, 1));
      if (P > .97 && !born) { born = true; name.classList.remove("wx-born"); void name.offsetWidth; name.classList.add("wx-born"); }
      if (P < .5 && born) { born = false; name.classList.remove("wx-born"); }
    }
    requestAnimationFrame(loop);
    return hold;
  }

  function renumber() {
    var map = { "x-grav": "02", "x-peel": "03", "x-name": "06" };
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (!s) return; var b = s.querySelector(".mono b, p b"); if (b && /^0\d$/.test(b.textContent.trim())) b.textContent = map[id]; });
  }

  function mount() {
    if (!document.getElementById("wx-css")) { var st = document.createElement("style"); st.id = "wx-css"; st.textContent = CSS; document.head.appendChild(st); }
    try { mountZoom(); } catch (e) { console.warn("[wa-exp] zoom", e); }
    try { mountRip(); } catch (e) { console.warn("[wa-exp] rip", e); }
    try { mountBH(); } catch (e) { console.warn("[wa-exp] bh", e); }
    renumber();
  }
  function check() {
    if (pathKey() !== "/experience") return;
    if (document.getElementById("x-peel") && document.getElementById("x-name") && document.getElementById("xshold") && !document.getElementById("wx-zoom")) {
      var go = function () { mount(); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    }
  }
  setInterval(check, 800); check();
})();
