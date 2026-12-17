(function () {
  if (typeof window === "undefined" || window.__waHoliday) return;
  window.__waHoliday = 1;

  var qs = new URLSearchParams(location.search);
  var force = qs.get("holiday") === "1", off = qs.get("holiday") === "0";
  var now = new Date(), mo = now.getMonth() + 1, dd = now.getDate();
  var TEST_ONLY = false; /* set false to switch the theme on for every visitor (Dec 1 - Jan 6) */
  try { if (force) sessionStorage.setItem("waHoliday", "1"); if (off) sessionStorage.removeItem("waHoliday"); force = force || sessionStorage.getItem("waHoliday") === "1"; } catch (e) {}
  var season = mo === 12 || (mo === 1 && dd <= 6);
  if (off || !(force || (season && !TEST_ONLY))) return;

  var PAGES = ["/", "/work", "/services", "/about", "/contact", "/experience"]; /* "/" and "/experience" get the full show, the rest the light version */
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = matchMedia("(max-width: 760px)").matches;
  var coarse = matchMedia("(pointer: coarse)").matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var NS = "http://www.w3.org/2000/svg";

  var C = { cran: "#8E3B46", red: "#B8323A", deep: "#6E2733", gold: "#C6A66A", ivory: "#F2EDE4", pine: "#2F4A36", wood: "#C9A06B", wood2: "#A67C4A", twine: "#B89A6A" };

  function pathKey() { return location.pathname.replace(/\/+$/, "") || "/"; }
  function isNight() {
    var h = document.querySelector(".wa-hdr") || document.documentElement;
    var bg = (getComputedStyle(h).getPropertyValue("--bg") || "").trim().toLowerCase();
    if (bg) return bg !== "#f2ede4";
    var c = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255];
    return (+c[0] + +c[1] + +c[2]) / 3 < 128;
  }

  var css = document.createElement("style");
  css.id = "wa-holiday-css";
  css.textContent = [
    ".wah-layer{position:fixed;inset:0;pointer-events:none;z-index:9990}",
    ".wah-bokeh{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}",
    ".wah-bokeh i{position:absolute;border-radius:50%;filter:blur(2px);animation:wahFloat var(--d) ease-in-out infinite alternate}",
    "@keyframes wahFloat{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--dx),var(--dy),0)}}",
    ".wah-lights{position:fixed;left:0;right:0;top:0;height:30px;pointer-events:none;z-index:9991}",
    ".wah-lights .b{animation:wahTw var(--t) ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}",
    "@keyframes wahTw{0%{opacity:.55}100%{opacity:1}}",
    ".wah-orn{position:fixed;top:0;pointer-events:none;z-index:9989;transform-origin:50% 0;will-change:transform}",
    ".wah-hat{position:fixed;pointer-events:none;z-index:9992;transform-origin:50% 100%}",
    "html.wah-off .wah-layer,html.wah-off .wah-lights,html.wah-off .wah-orn,html.wah-off .wah-hat,html.wah-off .wah-bokeh{display:none!important}",
    ".wah-foot{position:absolute;pointer-events:none;inset:0;overflow:visible;z-index:2}",
    "@media (prefers-reduced-motion: reduce){.wah-lights .b,.wah-bokeh i{animation:none}}"
  ].join("\n");

  /* ---------- SVG helpers ---------- */
  function svg(w, h, inner, cls, vw, vh) {
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("width", w); s.setAttribute("height", h);
    s.setAttribute("viewBox", "0 0 " + (vw || w) + " " + (vh || h));
    s.setAttribute("aria-hidden", "true");
    if (cls) s.setAttribute("class", cls);
    s.innerHTML = inner;
    return s;
  }
  var uid = 0;
  function defs() {
    var p = "w" + (++uid);
    return {
      id: p,
      html:
        '<defs>' +
        '<filter id="' + p + 'fur" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>' +
        '<filter id="' + p + 'felt"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="linear" slope=".18"/></feComponentTransfer><feComposite in="a" in2="SourceGraphic" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>' +
        '<pattern id="' + p + 'tartan" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">' +
        '<rect width="16" height="16" fill="' + C.red + '"/>' +
        '<rect x="0" y="5" width="16" height="4" fill="' + C.deep + '" opacity=".85"/><rect x="5" y="0" width="4" height="16" fill="' + C.deep + '" opacity=".6"/>' +
        '<rect x="0" y="12" width="16" height="1.2" fill="' + C.pine + '"/><rect x="12" y="0" width="1.2" height="16" fill="' + C.pine + '"/>' +
        '<rect x="0" y="2" width="16" height=".6" fill="' + C.gold + '" opacity=".9"/><rect x="2" y="0" width=".6" height="16" fill="' + C.gold + '" opacity=".7"/>' +
        '</pattern>' +
        '<pattern id="' + p + 'knit" width="6" height="5" patternUnits="userSpaceOnUse">' +
        '<rect width="6" height="5" fill="' + C.red + '"/><path d="M0 0 L3 4 L6 0" fill="none" stroke="' + C.deep + '" stroke-width=".9" opacity=".55"/></pattern>' +
        '<radialGradient id="' + p + 'glow"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
        '</defs>'
    };
  }
  function stitch(d, col) { return '<path d="' + d + '" fill="none" stroke="' + (col || C.ivory) + '" stroke-width="1.1" stroke-dasharray="3 2.4" stroke-linecap="round" opacity=".9"/>'; }

  function stocking(scale) {
    var D = defs(), p = D.id;
    var body = "M14 30 L46 30 L46 70 Q46 80 54 86 L66 94 Q76 101 70 112 Q63 122 50 116 L20 100 Q10 94 12 82 Z";
    var inner = D.html +
      '<path d="M31 0 L31 30" stroke="' + C.red + '" stroke-width="2.4"/>' +
      '<path d="' + body + '" fill="url(#' + p + 'tartan)" filter="url(#' + p + 'felt)"/>' +
      '<path d="M50 116 Q63 122 70 112 Q74 104 68 98 Q60 108 48 106 Z" fill="' + C.cran + '" filter="url(#' + p + 'felt)"/>' +
      stitch("M16 34 L16 80 Q15 92 24 98 L52 112") +
      '<g filter="url(#' + p + 'fur)"><rect x="9" y="20" width="42" height="17" rx="7" fill="' + C.ivory + '"/>' +
      '<rect x="12" y="22" width="36" height="5" rx="2.5" fill="#ffffff" opacity=".6"/></g>' +
      '<circle cx="40" cy="47" r="5.2" fill="' + C.wood + '"/><circle cx="40" cy="47" r="5.2" fill="none" stroke="' + C.wood2 + '" stroke-width=".8"/>' +
      '<g fill="' + C.wood2 + '"><circle cx="38.6" cy="45.6" r=".8"/><circle cx="41.4" cy="45.6" r=".8"/><circle cx="38.6" cy="48.4" r=".8"/><circle cx="41.4" cy="48.4" r=".8"/></g>';
    return { el: svg(80 * scale, 124 * scale, inner, null, 80, 124), w: 80 * scale, h: 124 * scale, ax: 31 * scale };
  }
  function hat(scale) {
    var D = defs(), p = D.id;
    var inner = D.html +
      '<path d="M40 0 L40 22" stroke="' + C.twine + '" stroke-width="1.6"/>' +
      '<circle cx="40" cy="22" r="7" fill="' + C.ivory + '" filter="url(#' + p + 'fur)"/>' +
      '<path d="M40 26 Q30 44 22 62 Q16 74 12 82 L68 82 Q62 60 54 44 Q48 32 40 26 Z" fill="url(#' + p + 'knit)" filter="url(#' + p + 'felt)"/>' +
      '<g filter="url(#' + p + 'fur)"><rect x="6" y="76" width="68" height="16" rx="8" fill="' + C.ivory + '"/>' +
      '<rect x="10" y="78" width="60" height="4" rx="2" fill="#fff" opacity=".6"/></g>';
    return { el: svg(80 * scale, 96 * scale, inner, null, 80, 96), w: 80 * scale, h: 96 * scale, ax: 40 * scale };
  }
  function heart(scale) {
    var D = defs(), p = D.id;
    var h = "M30 62 C10 48 2 36 4 26 C6 14 20 10 30 22 C40 10 54 14 56 26 C58 36 50 48 30 62 Z";
    var inner = D.html +
      '<path d="M30 0 L30 16" stroke="' + C.red + '" stroke-width="2.2"/>' +
      '<path d="' + h + '" fill="' + C.cran + '" filter="url(#' + p + 'felt)"/>' +
      stitch("M30 56 C14 45 8 36 9.5 27 C11 18 21 16 30 27 C39 16 49 18 50.5 27 C52 36 46 45 30 56 Z") +
      '<circle cx="30" cy="34" r="6" fill="' + C.ivory + '" opacity=".92" filter="url(#' + p + 'felt)"/>' +
      '<path d="M30 30 L31.2 33 L34.4 33.2 L31.9 35.1 L32.8 38.2 L30 36.4 L27.2 38.2 L28.1 35.1 L25.6 33.2 L28.8 33 Z" fill="' + C.cran + '"/>';
    return { el: svg(60 * scale, 66 * scale, inner, null, 60, 66), w: 60 * scale, h: 66 * scale, ax: 30 * scale };
  }
  function star(scale) {
    var D = defs(), p = D.id;
    var s = "M35 14 L42.5 30 L60 32 L47 44 L50.5 61 L35 52.5 L19.5 61 L23 44 L10 32 L27.5 30 Z";
    var inner = D.html +
      '<path d="M35 0 L35 15" stroke="' + C.twine + '" stroke-width="1.6"/>' +
      '<path d="' + s + '" fill="' + C.wood + '"/>' +
      '<path d="M18 33 Q35 36 54 33 M16 40 Q35 44 52 40 M22 48 Q35 51 48 48 M26 55 Q35 57 44 55" fill="none" stroke="' + C.wood2 + '" stroke-width=".7" opacity=".7"/>' +
      '<path d="' + s + '" fill="none" stroke="' + C.wood2 + '" stroke-width="1"/>' +
      '<circle cx="35" cy="18" r="1.6" fill="' + C.wood2 + '"/>';
    return { el: svg(70 * scale, 64 * scale, inner, null, 70, 64), w: 70 * scale, h: 64 * scale, ax: 35 * scale };
  }
  function cane(scale) {
    var D = defs(), p = D.id;
    var d = "M14 92 L14 30 Q14 12 30 12 Q46 12 46 28";
    var inner = D.html +
      '<clipPath id="' + p + 'cc"><path d="' + d + '" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round"/></clipPath>' +
      '<path d="' + d + '" fill="none" stroke="' + C.ivory + '" stroke-width="9" stroke-linecap="round"/>' +
      '<g clip-path="url(#' + p + 'cc)">' + (function () { var o = ""; for (var i = -6; i < 16; i++) o += '<path d="M-10 ' + (i * 9) + ' L70 ' + (i * 9 - 34) + '" stroke="' + C.red + '" stroke-width="3.6"/>'; return o; })() + '</g>' +
      '<path d="M46 0 L46 25" stroke="' + C.red + '" stroke-width="2"/>';
    return { el: svg(60 * scale, 100 * scale, inner, null, 60, 100), w: 60 * scale, h: 100 * scale, ax: 46 * scale };
  }
  function bauble(scale) {
    var D = defs(), p = D.id;
    var inner = D.html +
      '<path d="M30 0 L30 14" stroke="' + C.gold + '" stroke-width="1.4"/>' +
      '<rect x="24" y="12" width="12" height="8" rx="2" fill="' + C.wood2 + '"/>' +
      '<circle cx="30" cy="42" r="22" fill="' + C.gold + '"/>' +
      '<path d="M8 42 Q30 50 52 42" fill="none" stroke="' + C.cran + '" stroke-width="3" opacity=".85"/>' +
      '<ellipse cx="22" cy="33" rx="6" ry="4" fill="url(#' + p + 'glow)" opacity=".75"/>';
    return { el: svg(60 * scale, 66 * scale, inner, null, 60, 66), w: 60 * scale, h: 66 * scale, ax: 30 * scale };
  }

  /* ---------- state ---------- */
  var layer, ctx, cw = 0, ch = 0, raf = 0, last = 0, built = false, full = false;
  var flakes = [], bits = [], targets = [], piles = new WeakMap(), orns = [], lights, hatEl, bokeh, footBits = [];
  var mouse = { x: -999, y: -999, vx: 0 }, lastScroll = scrollY, scrollV = 0;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function mkFlake(top) {
    return { x: rnd(0, cw), y: top ? rnd(-ch, 0) : rnd(0, ch), r: rnd(1, 2.8), vy: rnd(22, 52), ph: rnd(0, 6.28), sw: rnd(8, 22), py: 0 };
  }
  function resize() {
    cw = innerWidth; ch = innerHeight;
    layer.width = cw * DPR; layer.height = ch * DPR;
    layer.style.width = cw + "px"; layer.style.height = ch + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  var SEL = ".wa-tgl,.wa-mbtn,.wac-chip,[data-snow],button,a,article,[class*='card']";
  var occ = new WeakMap(), occTick = 0, lastNight = null;
  function scanTargets() {
    var list = [], seen = 0, els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length && seen < 160; i++) {
      var el = els[i];
      if (el.closest(".wah-layer,.wa-menu,#bp-web-widget-container,[id^='bp-']")) continue;
      var r = el.getBoundingClientRect();
      if (r.width < 44 || r.height < 24 || r.width > 700) continue;
      if (el.closest(".wa-hdr") && r.top < 30) continue;
      var cs = getComputedStyle(el);
      var solid = el.classList.contains("wa-foot") || el.classList.contains("wa-tgl") || el.classList.contains("wa-mbtn") || el.classList.contains("wac-chip") || el.hasAttribute("data-snow") ||
        (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none") ||
        (cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent");
      if (!solid) continue;
      if (cs.visibility === "hidden" || +cs.opacity < .2) continue;
      seen++;
      list.push(el);
      var rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, r.height / 2, r.width / 2);
      if (piles.has(el)) piles.get(el).rad = rad;
      if (!piles.has(el)) {
        var bins = Math.max(8, Math.ceil(r.width / 4));
        var np = { h: new Float32Array(bins), w: r.width, max: el.classList.contains("wa-foot") ? 12 : Math.min(9, Math.max(4, r.height * .22)), rad: rad, fixed: false, dirty: true };
        piles.set(el, np); attach(el, np, cs);
        if (!coarse) el.addEventListener("pointerenter", function () { shake(this); });
      }
    }
    targets = list;
  }
  /* each pile lives inside its own element, so it moves, hides and gets covered together with it (no lag, no showing through) */
  var pileCvs = [];
  function attach(el, p, cs) {
    var ov = cs.overflowY || cs.overflow;
    if (ov === "hidden" || ov === "clip" || ov === "auto" || ov === "scroll" || el.tagName === "IMG") return; /* would clip the pile: drawn on the shared layer instead */
    if (cs.position === "static") el.style.position = "relative";
    var c = document.createElement("canvas"); c.className = "wah-pile"; c.setAttribute("aria-hidden", "true");
    el.appendChild(c); p.cv = c; p.cx = c.getContext("2d"); p.bt = parseFloat(cs.borderTopWidth) || 0; p.bl = parseFloat(cs.borderLeftWidth) || 0;
    pileCvs.push(c); sizePile(el, p);
  }
  var PH = 16;
  function sizePile(el, p) {
    var w = el.offsetWidth, extra = Math.ceil(Math.min(p.rad || 0, 24)) + 2;
    if (!w) return; p.lw = w; p.ext = extra;
    var c = p.cv; c.width = Math.round(w * DPR); c.height = Math.round((PH + extra) * DPR);
    c.style.cssText = "position:absolute;pointer-events:none;z-index:3;margin:0;padding:0;border:0;max-width:none;left:" + (-p.bl) + "px;top:" + (-(PH + p.bt)) + "px;width:" + w + "px;height:" + (PH + extra) + "px";
    p.dirty = true;
  }
  function paintPile(el, p, night) {
    if (!p.cv.isConnected) el.appendChild(p.cv);
    if (el.offsetWidth !== p.lw) sizePile(el, p);
    if (!p.dirty || !p.lw) return; p.dirty = false;
    var c = p.cx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, p.lw, PH + p.ext);
    drawPile(p, { left: 0, top: PH, width: p.lw }, night, c);
  }
  function surf(p, rx, w) {
    var rad = p.rad || 0; if (rad < 2) return { off: 0, flat: 1 };
    var d = rx < rad ? rad - rx : rx > w - rad ? rx - (w - rad) : 0;
    if (d <= 0) return { off: 0, flat: 1 };
    var k = Math.min(1, d / rad), off = rad - Math.sqrt(Math.max(0, rad * rad - d * d));
    return { off: off, flat: Math.max(0, 1 - k * k * 1.6) };
  }
  function pileAt(p, rx, w) {
    var i = Math.floor(rx / w * p.h.length);
    return i >= 0 && i < p.h.length ? p.h[i] : 0;
  }
  function land(p, rx, w, amt) {
    p.dirty = true;
    var n = p.h.length, c = rx / w * n, spread = 2.2;
    for (var i = Math.max(0, Math.floor(c - spread * 2)); i < Math.min(n, Math.ceil(c + spread * 2)); i++) {
      var edge = Math.min(i, n - 1 - i) / Math.max(1, n * .12); edge = Math.min(1, .15 + edge);
      var g = Math.exp(-((i - c) * (i - c)) / (2 * spread * spread));
      var sf = surf(p, (i + .5) / n * w, w);
      p.h[i] = Math.min(p.max * edge * sf.flat, p.h[i] + amt * g);
    }
  }
  function shake(el) {
    var p = piles.get(el); if (!p) return;
    var r = el.getBoundingClientRect(), n = p.h.length, total = 0;
    for (var i = 0; i < n; i++) {
      if (p.h[i] > .6 && Math.random() < .5 && bits.length < 220) {
        var x = r.left + (i + .5) / n * r.width;
        bits.push({ x: x, y: r.top - p.h[i] * .6, vx: rnd(-50, 50), vy: rnd(-80, -20), r: rnd(1, 2.4), life: 1 });
      }
      total += p.h[i]; p.h[i] = 0; p.dirty = true;
    }
  }

  function drawPile(p, r, night, cx) {
    var ctx = cx || layerCtx();
    var n = p.h.length, w = r.width, x0 = r.left, y0 = r.top, any = false;
    for (var i = 0; i < n; i++) if (p.h[i] > .3) { any = true; break; }
    if (!any) return;
    ctx.beginPath();
    var j0 = 0, j1 = n;
    while (j0 < n && p.h[j0] < .3) j0++;
    while (j1 > j0 && p.h[j1 - 1] < .3) j1--;
    var base = [];
    for (var j = j0; j <= j1; j++) base.push(surf(p, j / n * w, w).off);
    ctx.moveTo(x0 + j0 / n * w, y0 + base[0] + 1);
    for (var j = j0; j <= j1; j++) {
      var a = p.h[Math.max(0, j - 1)], b = p.h[Math.min(n - 1, j)], hh = (a + b) / 2;
      ctx.lineTo(x0 + j / n * w, y0 + base[j - j0] - hh + .6);
    }
    for (var j = j1; j >= j0; j--) ctx.lineTo(x0 + j / n * w, y0 + base[j - j0] + 1.2);
    ctx.closePath();
    ctx.fillStyle = night ? "rgba(250,250,252,.96)" : "#ffffff";
    if (!night) { ctx.shadowColor = "rgba(90,80,70,.28)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1; }
    ctx.fill();
    ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.strokeStyle = night ? "rgba(200,210,230,.35)" : "rgba(150,160,180,.45)";
    ctx.lineWidth = .8; ctx.stroke();
  }

  function layerCtx() { return ctx; }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
    if (document.hidden) return;
    var mod = document.getElementById("xomodal"), mo2 = !!document.querySelector(".xw.on") || document.documentElement.dataset.waDark === "1";
    if (mod && !mo2) { var ms = getComputedStyle(mod); mo2 = ms.display !== "none" && ms.visibility !== "hidden" && +ms.opacity > .05 && mod.getBoundingClientRect().height > 0; }
    document.documentElement.classList.toggle("wah-off", mo2);
    if (mo2) return;
    var night = isNightCached();
    ctx.clearRect(0, 0, cw, ch);

    var sy = scrollY; scrollV = scrollV * .85 + (sy - lastScroll) * .15; lastScroll = sy;

    var rects = [], chk = (++occTick % 3) === 0, nightFlip = night !== lastNight; lastNight = night;
    for (var k = 0; k < targets.length; k++) {
      var el = targets[k], pp = piles.get(el); if (!pp) continue;
      if (pp.cv) { if (nightFlip) pp.dirty = true; paintPile(el, pp, night); }
      if (el.dataset && el.dataset.wxPull) continue; var r = el.getBoundingClientRect();
      if (r.bottom < -20 || r.top > ch + 20 || r.width < 2) continue;
      if (chk) { var hx = r.left + r.width / 2, hy = r.top + Math.min(4, r.height / 2), hit = (hy >= 0 && hy < innerHeight && hx >= 0 && hx < innerWidth) ? document.elementFromPoint(hx, hy) : el; occ.set(el, !!(hit && hit !== el && !el.contains(hit) && !hit.contains(el))); }
      if (occ.get(el)) continue;
      rects.push([el, r, piles.get(el)]);
    }

    if (!reduce) {
      ctx.fillStyle = night ? "rgba(255,255,255,.88)" : "#ffffff";
      ctx.strokeStyle = night ? "rgba(255,255,255,0)" : "rgba(110,100,90,.35)";
      ctx.lineWidth = .7;
      for (var f = 0; f < flakes.length; f++) {
        var s = flakes[f];
        s.py = s.y;
        s.ph += dt * .9;
        s.y += s.vy * dt + scrollV * -.02;
        s.x += Math.sin(s.ph) * s.sw * dt;
        var landed = false;
        for (var q = 0; q < rects.length; q++) {
          var R = rects[q][1], P = rects[q][2];
          if (s.x < R.left || s.x > R.right) continue;
          var top = R.top + surf(P, s.x - R.left, R.width).off - pileAt(P, s.x - R.left, R.width);
          if (s.py <= top && s.y >= top && top > 0 && top < ch) {
            land(P, s.x - R.left, R.width, s.r * .55); landed = true; break;
          }
        }
        if (landed || s.y > ch + 10 || s.x < -20 || s.x > cw + 20) { var nf = mkFlake(true); nf.y = rnd(-40, -5); flakes[f] = nf; continue; }
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill(); if (!night) ctx.stroke();
      }
      for (var b = bits.length - 1; b >= 0; b--) {
        var o = bits[b];
        o.vy += 260 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.life -= dt * .7;
        if (o.life <= 0 || o.y > ch + 10) { bits.splice(b, 1); continue; }
        ctx.globalAlpha = Math.max(0, o.life);
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 6.283); ctx.fill(); if (!night) ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    for (var d = 0; d < rects.length; d++) if (!rects[d][2].cv) drawPile(rects[d][2], rects[d][1], night);

    if (orns.length) swing(dt, sy);
    if (hatEl) placeHat();
  }

  var nightV = null, nightT = 0;
  function isNightCached() { var t = performance.now(); if (nightV === null || t - nightT > 700) { nightV = isNight(); nightT = t; applyMode(nightV); } return nightV; }
  var modeApplied = null;
  function applyMode(n) {
    if (modeApplied === n) return; modeApplied = n;
    if (lights) lights.querySelector(".wire").setAttribute("stroke", n ? "#3a3226" : "#6b5a43");
    if (bokeh) bokeh.style.opacity = n ? "1" : ".45";
    footBits.forEach(function (fb) { if (fb.glow) fb.glow.style.opacity = n ? "1" : ".7"; });
  }

  /* ---------- ornaments ---------- */
  function buildOrnaments() {
    var spec = small
      ? [[.2, 70, stocking, .62], [.8, 50, heart, .8], [.5, 96, star, .7]]
      : [[.17, 70, stocking, .8], [.29, 42, heart, .85], [.41, 108, star, .82], [.59, 64, hat, .7], [.71, 30, cane, .75], [.83, 88, bauble, .8]];
    spec.forEach(function (s) {
      var o = s[2](s[3]);
      var wrap = document.createElement("div");
      wrap.className = "wah-orn";
      var rib = document.createElementNS(NS, "svg");
      rib.setAttribute("width", "4"); rib.setAttribute("height", String(s[1]));
      rib.setAttribute("style", "position:absolute;left:" + (o.ax - 2) + "px;top:0");
      rib.innerHTML = '<rect x="1.2" y="0" width="1.6" height="' + s[1] + '" fill="' + (s[2] === stocking || s[2] === heart || s[2] === cane ? C.red : C.twine) + '"/>';
      o.el.style.position = "absolute"; o.el.style.left = "0"; o.el.style.top = s[1] + "px";
      wrap.appendChild(rib); wrap.appendChild(o.el);
      wrap.style.width = o.w + "px"; wrap.style.height = (s[1] + o.h) + "px";
      document.body.appendChild(wrap);
      orns.push({ el: wrap, fx: s[0], ax: o.ax, a: rnd(-.04, .04), v: 0, len: s[1] + o.h * .6, k: rnd(7, 10) });
    });
  }
  function swing(dt, sy) {
    var lift = Math.min(1, sy / 700);
    for (var i = 0; i < orns.length; i++) {
      var o = orns[i], x = o.fx * cw;
      var dx = mouse.x - x, near = Math.abs(dx) < 70 && mouse.y < o.len + 40 && mouse.y > 20;
      if (near && !reduce) o.v += mouse.vx * .0009;
      if (!reduce) o.v += -scrollV * .0006;
      o.v += -o.k * o.a * dt; o.v *= Math.pow(.35, dt); o.a += o.v * dt * 6;
      o.a = Math.max(-.5, Math.min(.5, o.a));
      o.el.style.transform = "translate3d(" + (x - o.ax) + "px," + (-lift * (o.len + 140)) + "px,0) rotate(" + (reduce ? 0 : o.a) + "rad)";
      o.el.style.opacity = String(1 - lift * .9);
    }
    mouse.vx *= .8;
  }

  /* ---------- string lights ---------- */
  function buildLights() {
    var W = 1600, H = 30, n = small ? 14 : 26, cols = [C.cran, C.gold, C.ivory, C.red, "#5E8A64"];
    var d = "M0 4", pts = [], seg = 4, sw = W / seg;
    for (var s = 0; s < seg; s++) d += " Q" + (s * sw + sw / 2) + " 22 " + ((s + 1) * sw) + " 4";
    var inner = '<path class="wire" d="' + d + '" fill="none" stroke="#6b5a43" stroke-width="1.3"/>';
    for (var i = 0; i < n; i++) {
      var x = (i + .5) / n * W, si = Math.floor(x / sw), t = (x - si * sw) / sw, y = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * 22 + t * t * 4;
      var c = cols[i % cols.length], dur = (rnd(1.4, 3.2)).toFixed(2), dl = (-rnd(0, 3)).toFixed(2);
      inner += '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')"><rect x="-2" y="0" width="4" height="3" rx="1" fill="#4a4034"/>' +
        '<circle class="b" cx="0" cy="3" r="9" fill="' + c + '" opacity=".22" style="--t:' + dur + 's;animation-delay:' + dl + 's"/>' +
        '<ellipse class="b" cx="0" cy="7" rx="3.2" ry="4.4" fill="' + c + '" style="--t:' + dur + 's;animation-delay:' + dl + 's"/></g>';
    }
    lights = svg(W, H, inner, "wah-lights");
    lights.setAttribute("preserveAspectRatio", "none");
    lights.setAttribute("width", "100%");
    document.body.appendChild(lights);
  }

  /* ---------- hat on monogram ---------- */
  function buildHat() {
    var D = defs(), p = D.id;
    hatEl = svg(30, 26, D.html +
      '<path d="M4 20 Q10 6 20 3 Q27 1 28 8 Q24 6 21 9 Q18 14 18 20 Z" fill="' + C.red + '" filter="url(#' + p + 'felt)"/>' +
      '<circle cx="28" cy="9" r="3" fill="' + C.ivory + '" filter="url(#' + p + 'fur)"/>' +
      '<rect x="1" y="18" width="21" height="6" rx="3" fill="' + C.ivory + '" filter="url(#' + p + 'fur)"/>', "wah-hat");
    document.body.appendChild(hatEl);
  }
  function placeHat() {
    var a = document.querySelector('.wa-hdr a[aria-label*="back to start"] svg') || document.querySelector(".wa-hdr a svg");
    if (!a) { hatEl.style.display = "none"; return; }
    var r = a.getBoundingClientRect();
    if (r.width < 10) { hatEl.style.display = "none"; return; }
    hatEl.style.display = "block";
    var s = r.width / 54;
    hatEl.style.transform = "translate3d(" + (r.left - 6 * s) + "px," + (r.top - 15 * s) + "px,0) rotate(-14deg) scale(" + s + ")";
  }

  /* ---------- warm bokeh ---------- */
  function buildBokeh() {
    bokeh = document.createElement("div");
    bokeh.className = "wah-bokeh";
    var cols = ["rgba(255,170,90,.16)", "rgba(198,166,106,.18)", "rgba(255,120,70,.10)", "rgba(255,200,140,.14)"];
    var n = small ? 6 : 12, html = "";
    for (var i = 0; i < n; i++) {
      var left = i % 2 ? rnd(82, 98) : rnd(2, 18), top = rnd(8, 92), sz = rnd(60, 160);
      html += '<i style="left:' + left + '%;top:' + top + '%;width:' + sz + 'px;height:' + sz + 'px;background:radial-gradient(circle,' + cols[i % 4] + ' 0%,rgba(255,180,100,0) 70%);--d:' + rnd(9, 16).toFixed(1) + 's;--dx:' + rnd(-30, 30).toFixed(0) + 'px;--dy:' + rnd(-40, 40).toFixed(0) + 'px"></i>';
    }
    bokeh.innerHTML = html;
    document.body.appendChild(bokeh);
  }

  /* ---------- footer: stocking + fireplace glow ---------- */
  function buildFooter() {
    var f = document.querySelector(".wa-foot");
    if (!f || f.querySelector(".wah-foot")) return;
    if (getComputedStyle(f).position === "static") f.style.position = "relative";
    var box = document.createElement("div"); box.className = "wah-foot";
    var glow = document.createElement("div");
    glow.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:70%;background:radial-gradient(ellipse 70% 100% at 50% 110%,rgba(255,140,60,.30),rgba(255,140,60,0) 70%);mix-blend-mode:normal";
    if (pathKey() !== "/experience") box.appendChild(glow); /* the Experience footer has a piano; no fireplace glow over it */
    var st = stocking(small ? .9 : 1.25);
    var topY = -10, fbg = getComputedStyle(f).backgroundColor, fr = f.getBoundingClientRect(), kids = f.querySelectorAll("*");
    for (var i = 0; i < kids.length && i < 400; i++) {
      var kr = kids[i].getBoundingClientRect();
      if (kr.width > fr.width * .8 && kr.height > 40 && kr.height < 200) {
        var bgs = getComputedStyle(kids[i]).backgroundColor, bg = bgs.match(/[\d.]+/g);
        if (bg && bgs !== fbg && (bg.length < 4 || +bg[3] > .5)) { topY = kr.bottom - fr.top + 3; break; }
      }
    }
    var posX = null, lg = f.querySelector(".flogo"), lk = f.querySelector(".fl");
    if (lg) { var lr = lg.getBoundingClientRect(), kr = lk ? lk.getBoundingClientRect() : null;
      if (kr && kr.left > lr.right + st.w * .8) posX = (lr.right + kr.left) / 2 - fr.left - st.w / 2;
      else posX = Math.min(fr.width - st.w - 12, lr.right - fr.left + 8); }
    st.el.style.cssText = "position:absolute;top:" + topY + "px;" + (posX !== null ? "left:" + Math.max(8, posX) + "px" : "right:" + (small ? "8%" : "9%")) + ";transform:rotate(-4deg);transform-origin:" + st.ax + "px 0";
    box.appendChild(st.el);
    f.appendChild(box);
    footBits.push({ box: box, glow: glow });
  }

  /* ---------- lifecycle ---------- */
  function build() {
    if (built) return; built = true;
    full = pathKey() === "/" || pathKey() === "/experience";
    if (!css.isConnected) document.head.appendChild(css);
    layer = document.createElement("canvas"); layer.className = "wah-layer";
    ctx = layer.getContext("2d");
    document.body.appendChild(layer);
    resize();
    var count = reduce ? 0 : full ? (small ? 38 : 95) : (small ? 18 : 42);
    for (var i = 0; i < count; i++) flakes.push(mkFlake(false));
    buildLights(); buildHat();
    if (full) { if (!(small && pathKey() === "/experience")) buildOrnaments(); buildBokeh(); buildFooter(); }
    scanTargets();
    last = 0; raf = requestAnimationFrame(frame);
  }
  function teardown() {
    if (!built) return; built = false;
    cancelAnimationFrame(raf);
    [layer, lights, hatEl, bokeh].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
    orns.forEach(function (o) { o.el.remove(); });
    footBits.forEach(function (fb) { fb.box.remove(); });
    pileCvs.forEach(function (c) { c.remove(); }); pileCvs = [];
    flakes = []; bits = []; orns = []; footBits = []; targets = []; piles = new WeakMap();
    lights = hatEl = bokeh = null; modeApplied = null;
  }
  var cur = null;
  function route() {
    var k = pathKey();
    if (k === cur) return;
    var prevKey = cur;
    cur = k;
    var expOk = /[?&]exp=1/.test(location.search); try { expOk = expOk || sessionStorage.getItem("waExp") === "1"; } catch (e) {}
    if (PAGES.indexOf(k) < 0) { teardown(); return; }
    var isFull = function (p) { return p === "/" || p === "/experience"; };
    if (built && isFull(cur === k ? prevKey : prevKey) !== isFull(k)) teardown();
    setTimeout(function () { if (pathKey() === k) build(); }, 400);
  }

  addEventListener("resize", function () { if (built) { resize(); small = matchMedia("(max-width: 760px)").matches; } });
  addEventListener("mousemove", function (e) { mouse.vx = mouse.vx * .5 + (e.clientX - mouse.x) * .5; mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  setInterval(function () { route(); if (built) { scanTargets(); if (full) buildFooter(); } }, 1500);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", route); else route();
})();
