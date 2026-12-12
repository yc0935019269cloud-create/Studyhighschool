/* 段考複習站引擎：心智圖（改寫自 mindmap/mindmap.js）＋題目抽屜＋清單頁共用元件 */
(function () {
  var TYPES = { single: "單選", multi: "多選", fill: "填充／計算", free: "問答" };
  var LVS = { 1: ["★☆☆", "觀念"], 2: ["★★☆", "標準"], 3: ["★★★", "難題"] };
  var LETTERS = "ABCDEFGH";

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function plain(s) { return String(s || "").replace(/<[^>]+>/g, ""); }

  /* ---------- 資料登錄與載入 ---------- */
  var R = window.REVIEW = {
    maps: {}, qs: {}, status: {},
    CATALOG: {
      phys6: { subject: "物理", title: "第6單元　動量與角動量", page: "map.html" },
      physh: { subject: "物理", title: "學校老師物理講義　題目與詳解", page: "list.html" },
      chem2: { subject: "化學", title: "化學　第2單元", page: "map.html" },
      chem3: { subject: "化學", title: "化學　第3單元", page: "map.html" },
      bio3: { subject: "生物", title: "生物　第3單元　遺傳學", page: "map.html" },
      bio4: { subject: "生物", title: "生物　第4單元", page: "map.html" },
      earth3: { subject: "地科", title: "地科　第3單元　地質", page: "map.html" },
      earth4: { subject: "地科", title: "地科　第4單元", page: "map.html" }
    },
    map: function (code, obj) { R.maps[code] = obj; },
    questions: function (code, arr) { R.qs[code] = arr; },
    // kind: "map" | "q"；cb(ok)
    load: function (code, kind, cb) {
      var key = code + "." + kind;
      if (R.status[key] === "ok") return cb(true);
      var s = document.createElement("script");
      s.src = "data/" + code + "." + kind + ".js";
      s.onload = function () { R.status[key] = "ok"; cb(kind === "map" ? !!R.maps[code] : !!R.qs[code]); };
      s.onerror = function () { R.status[key] = "fail"; cb(false); };
      document.head.appendChild(s);
    },
    qCard: qCard,
    bind: bind,
    plain: plain
  };

  /* ---------- 題目卡片 ---------- */
  function qCard(q, i) {
    var lv = LVS[q.lv] || LVS[2];
    var h = '<article class="qc" data-id="' + (q.id || "") + '"><header class="qh">' +
      '<span class="qn">第 ' + (i + 1) + ' 題</span>' +
      (/學測|分科|指考|段考|北北基|北聯|大考|歷屆|會考|模擬考/.test(q.src || "") && !/改編/.test(q.src || "") ? '<span class="src">' + q.src + "</span>" : "") +
      '<span class="lv lv' + (q.lv || 2) + '" title="難度：' + lv[1] + '">' + lv[0] + " " + lv[1] + "</span>" +
      '<span class="ty">' + (TYPES[q.type] || "") + "</span>";
    (q.tags || []).forEach(function (t) { h += '<span class="tag">' + t + "</span>"; });
    h += '</header><div class="stem">' + (q.stem || "") + "</div>";
    if (q.opts && q.opts.length) {
      h += '<ol class="opts">';
      q.opts.forEach(function (o, k) { h += '<li><span class="ol">' + LETTERS[k] + "</span><span>" + o + "</span></li>"; });
      h += "</ol>";
    }
    h += '<button type="button" class="sb">看詳解</button><div class="sol" hidden></div></article>';
    return h;
  }

  function initSteps(root) {
    root.querySelectorAll(".steps").forEach(function (box) {
      var sts = [].slice.call(box.querySelectorAll(":scope > .st")), cur = 0;
      if (!sts.length) return;
      var bar = el("div", "stbar");
      var prev = el("button", "stbtn", "‹ 上一步"), next = el("button", "stbtn pri", "下一步 ›"), cnt = el("span", "stcnt");
      prev.type = next.type = "button";
      bar.appendChild(prev); bar.appendChild(cnt); bar.appendChild(next);
      box.appendChild(bar);
      function render() {
        sts.forEach(function (s, i) {
          s.hidden = i > cur;
          s.classList.toggle("cur", i === cur);
        });
        cnt.textContent = (cur + 1) + " / " + sts.length;
        prev.disabled = cur === 0;
        next.disabled = cur === sts.length - 1;
      }
      prev.onclick = function () { if (cur > 0) { cur--; render(); } };
      next.onclick = function () { if (cur < sts.length - 1) { cur++; render(); } };
      render();
    });
  }

  var lb;
  function lightbox(src, alt) {
    if (!lb) {
      lb = el("div", "lightbox");
      lb.hidden = true;
      lb.addEventListener("click", closeLightbox);
      document.body.appendChild(lb);
    }
    lb.innerHTML = '<img alt=""><span class="lbx">×</span>';
    lb.firstChild.src = src; lb.firstChild.alt = alt || "";
    lb.hidden = false;
  }
  function closeLightbox() { if (lb) lb.hidden = true; }
  function lightboxOpen() { return lb && !lb.hidden; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lightboxOpen()) { closeLightbox(); e.stopImmediatePropagation(); } }, true);

  // 容器內：看詳解、圖片放大。qmap: id → q
  function bind(container, qmap) {
    container.addEventListener("click", function (e) {
      var t = e.target;
      if (t.tagName === "IMG" && t.closest(".qc, .dnote")) { lightbox(t.currentSrc || t.src, t.alt); return; }
      var btn = t.closest && t.closest(".sb");
      if (!btn) return;
      var card = btn.closest(".qc"), sol = card.querySelector(".sol");
      if (!sol.dataset.built) {
        var q = qmap[card.getAttribute("data-id")] || {};
        var ans = q.ans != null && q.ans !== "" ? '<div class="ans">答案：<b>' + q.ans + "</b></div>" : "";
        sol.innerHTML = ans + '<div class="solb">' + (q.sol || "（詳解準備中）") + "</div>";
        initSteps(sol);
        sol.dataset.built = "1";
      }
      var show = sol.hidden;
      sol.hidden = !show;
      btn.textContent = show ? "收起詳解" : "看詳解";
      btn.classList.toggle("on", show);
    });
  }

  /* ---------- 心智圖 ---------- */
  var GX = 46, GY = 10, DUR = 260;
  var stage, world, svg, drawer, dBody, dNav, grip, nodes = [], root, scale = 1, tx = 0, ty = 0, sel = null, animId = 0;
  var code, qmap = {}, byNode = {}, qNodes = [];
  var drOn = false, drW = 0, drH = 0;
  var mq = window.matchMedia("(max-width:768px)");

  function build(d, parent, depth) {
    var n = { d: d, parent: parent, depth: depth, kids: [], open: depth < 1, x: 0, y: 0, vis: depth === 0 };
    n.q = (d.id && byNode[d.id]) || [];
    var hasInfo = d.n || n.q.length || (d.anim && d.anim.length);
    n.hasInfo = !!hasInfo;
    n.el = el("div", "nd" + (depth === 0 ? " root" : "") + (depth === 1 ? " d1" : "") + (d.c && d.c.length ? " br" : "") +
      (hasInfo ? " hasnote" : "") + (n.q.length ? " hasq" : ""));
    n.el.appendChild(el("span", "tx", d.t));
    nodes.push(n);
    if (n.q.length) qNodes.push(n);
    (d.c || []).forEach(function (cd) { n.kids.push(build(cd, n, depth + 1)); });
    n.sub = 0; n.subAnim = false;
    n.kids.forEach(function (k) { n.sub += k.q.length + k.sub; n.subAnim = n.subAnim || k.subAnim || !!(k.d.anim && k.d.anim.length); });
    if (n.q.length || n.sub || n.subAnim || (d.anim && d.anim.length)) {
      var meta = el("div", "meta");
      if (n.q.length) meta.appendChild(el("span", "bd", n.q.length + " 題"));
      if (n.sub) meta.appendChild(el("span", "bd soft", (n.q.length ? "子 " : "") + n.sub + " 題"));
      if (n.subAnim) meta.appendChild(el("span", "am", "▶"));
      (d.anim || []).forEach(function (a) {
        var b = el("a", "ab", "▶ " + (a.t || "動畫"));
        b.href = a.href; b.target = "_blank"; b.rel = "noopener";
        b.title = "播放動畫（開新分頁）";
        b.addEventListener("click", function (ev) { ev.stopPropagation(); });
        b.addEventListener("pointerdown", function (ev) { ev.stopPropagation(); });
        meta.appendChild(b);
      });
      n.el.appendChild(meta);
      n.el.classList.add("hasmeta");
    }
    if (d.c && d.c.length) {
      n.tg = el("button", "tg");
      n.tg.type = "button";
      n.tg.setAttribute("aria-label", "展開／收起");
      n.tg.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(n); });
      n.tg.addEventListener("pointerdown", function (ev) { ev.stopPropagation(); });
      n.el.appendChild(n.tg);
    }
    n.el.addEventListener("pointerdown", function (ev) { ev.stopPropagation(); });
    n.el.addEventListener("click", function () {
      if (n.hasInfo) clickNode(n);
      else if (n.kids.length) toggle(n);
    });
    world.appendChild(n.el);
    n.vk = []; n.vOn = false;
    if (d.n || (d.anim && d.anim.length)) n.vk.push(mkVirtual(n, "note"));
    if (n.q.length) n.vk.push(mkVirtual(n, "qcard"));
    return n;
  }

  // 說明卡／題目卡：當作節點的虛擬子節點，交給 lay 排版
  function mkVirtual(p, kind) {
    var v = { d: { t: "" }, parent: p, depth: p.depth + 1, kids: [], vk: [], q: [], sub: 0, open: false, vOn: false,
      x: 0, y: 0, vis: false, virtual: kind };
    if (kind === "note") {
      var h = "";
      (p.d.anim || []).forEach(function (a) {
        h += '<a class="abig" href="' + a.href + '" target="_blank" rel="noopener"><i>▶</i><span>播放動畫：' + (a.t || "動畫") + "</span></a>";
      });
      v.el = el("div", "nd vcard note", h + (p.d.n || ""));
      [].forEach.call(v.el.querySelectorAll("img"), function (im) {
        im.addEventListener("load", function () { measure(); relayout(null, false); });
      });
    } else {
      v.el = el("div", "nd vcard qcard", "📝 題目 " + p.q.length + " 題 →");
      v.el.setAttribute("role", "button");
      v.el.addEventListener("click", function () { showDrawer(p); });
    }
    v.el.addEventListener("pointerdown", function (ev) { ev.stopPropagation(); });
    world.appendChild(v.el);
    nodes.push(v);
    return v;
  }

  function allKids(n) { return n.vk.concat(n.kids); }
  function shownKids(n) { return (n.vOn ? n.vk : []).concat(n.open ? n.kids : []); }

  function measure() { nodes.forEach(function (n) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; }); }

  function lay(n, x, y) {
    n.x = x;
    var shown = shownKids(n);
    if (!shown.length) { n.y = y; return n.h; }
    var cx = x + n.w + GX, cy = y, first = null, last = null;
    shown.forEach(function (k, i) {
      if (i) cy += GY;
      var h = lay(k, cx, cy);
      if (!first) first = k;
      last = k;
      cy += h;
    });
    var total = cy - y;
    var mid = (first.y + first.h / 2 + last.y + last.h / 2) / 2;
    n.y = mid - n.h / 2;
    if (n.h > total) { var shift = (n.h - total) / 2; shown.forEach(function (k) { moveTree(k, shift); }); n.y = y; return n.h; }
    if (n.y < y) { var s2 = y - n.y; shown.forEach(function (k) { moveTree(k, s2); }); n.y = y; total += s2; }
    return Math.max(total, n.y + n.h - y);
  }
  function moveTree(n, dy) { n.y += dy; shownKids(n).forEach(function (k) { moveTree(k, dy); }); }
  function markVis(n, v) {
    n.vis = v;
    n.vk.forEach(function (k) { markVis(k, v && n.vOn); });
    n.kids.forEach(function (k) { markVis(k, v && n.open); });
  }
  function hiddenTargets(n, anchor) {
    allKids(n).forEach(function (k) {
      if (!k.vis) { k.x = anchor.x + anchor.w - k.w; k.y = anchor.y + anchor.h / 2 - k.h / 2; hiddenTargets(k, anchor); }
      else hiddenTargets(k, k);
    });
  }
  function edgePath(a, b) {
    var x1 = a.cx + a.w, y1 = a.cy + a.h / 2, x2 = b.cx, y2 = b.cy + b.h / 2, m = (x1 + x2) / 2;
    return "M" + x1 + "," + y1 + " C" + m + "," + y1 + " " + m + "," + y2 + " " + x2 + "," + y2;
  }
  function paint() {
    var paths = [];
    nodes.forEach(function (n) {
      n.el.style.transform = "translate(" + n.cx + "px," + n.cy + "px)";
      n.el.style.opacity = n.op;
      n.el.style.visibility = n.op < 0.02 ? "hidden" : "visible";
      if (n.parent && n.op > 0.02) paths.push('<path' + (n.virtual ? ' class="v"' : '') + ' style="opacity:' + n.op + '" d="' + edgePath(n.parent, n) + '"/>');
      if (n.tg) n.tg.textContent = n.open ? "‹" : "›";
    });
    svg.innerHTML = paths.join("");
    world.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + scale + ")";
  }
  function relayout(anchor, animate, focus) {
    markVis(root, true);
    lay(root, 0, 0);
    hiddenTargets(root, root);
    var from = nodes.map(function (n) { return [n.cx, n.cy, n.op]; });
    var tx0 = tx, ty0 = ty, tx1 = tx, ty1 = ty;
    if (anchor && anchor.cx != null) { tx1 = tx - (anchor.x - anchor.cx) * scale; ty1 = ty - (anchor.y - anchor.cy) * scale; }
    if (focus && anchor) {
      if (!(anchor.op > 0.5)) { tx1 = tx; ty1 = ty; }
      var W = stage.clientWidth, top = topH(), H = stage.clientHeight;
      var sx = tx1 + anchor.x * scale, sy = ty1 + anchor.y * scale + anchor.h * scale / 2, cyc = top + (H - top) / 2;
      if (mq.matches) { tx1 += W * 0.15 - sx; ty1 += cyc - sy; }
      else {
        if (sx > W * 0.4 || sx < W * 0.03) tx1 += W * 0.2 - sx;
        ty1 += (cyc - sy) * 0.5;
      }
      // 說明卡／題目卡要完整進入畫面（右緣不超出，節點本體至少露出一部分）
      var cards = anchor.vOn ? anchor.vk : [];
      if (cards.length) {
        var rw = 0, minY = 1e9, maxY = -1e9;
        cards.forEach(function (c) { rw = Math.max(rw, c.w); minY = Math.min(minY, c.y); maxY = Math.max(maxY, c.y + c.h); });
        var rEdge = tx1 + (anchor.x + anchor.w + GX + rw) * scale;
        if (rEdge > W - 12) tx1 -= rEdge - (W - 12);
        var minSx = mq.matches ? 50 - anchor.w * scale : 12;
        if (tx1 + anchor.x * scale < minSx) tx1 = minSx - anchor.x * scale;
        if ((maxY - minY) * scale > H - top - 20) ty1 = top + 10 - minY * scale;
        else {
          var bot = ty1 + maxY * scale, tp = ty1 + minY * scale;
          if (bot > H - 10) ty1 -= bot - (H - 10);
          tp = ty1 + minY * scale;
          if (tp < top) ty1 += top - tp;
        }
      }
    }
    var id = ++animId;
    if (!animate || from[0][0] == null) {
      nodes.forEach(function (n) { n.cx = n.x; n.cy = n.y; n.op = n.vis ? 1 : 0; });
      tx = tx1; ty = ty1; paint(); return;
    }
    var t0 = performance.now();
    (function step(now) {
      if (id !== animId) return;
      var p = Math.min(1, (now - t0) / DUR), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      nodes.forEach(function (n, i) {
        var f = from[i];
        n.cx = f[0] + (n.x - f[0]) * e; n.cy = f[1] + (n.y - f[1]) * e;
        n.op = f[2] + ((n.vis ? 1 : 0) - f[2]) * e;
      });
      tx = tx0 + (tx1 - tx0) * e; ty = ty0 + (ty1 - ty0) * e;
      paint();
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function toggle(n) { n.open = !n.open; relayout(n, true, n.open); }
  function setAll(open) {
    nodes.forEach(function (n) { if (n.kids.length) n.open = open || n.depth < 1; });
    relayout(null, false);
    fit();
  }
  function topH() { return document.querySelector(".mm-top").offsetHeight + 16; }
  // readable：手機初始縮放，字至少約 13px；根節點垂直置中、靠左
  function fitReadable() {
    var top = topH(), H = stage.clientHeight;
    scale = 0.95;
    tx = 16 - root.x * scale;
    ty = top + (H - top) / 2 - (root.y + root.h / 2) * scale;
    paint();
  }
  function fit(readable) {
    if (readable === true && mq.matches) return fitReadable();
    var minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    nodes.forEach(function (n) {
      if (!n.vis) return;
      minX = Math.min(minX, n.x); minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + n.w + 14); maxY = Math.max(maxY, n.y + n.h);
    });
    var top = topH();
    var W = stage.clientWidth - 40, H = stage.clientHeight - top - 30;
    scale = Math.max(0.25, Math.min(1.15, W / (maxX - minX), H / (maxY - minY)));
    tx = 20 + (W - (maxX - minX) * scale) / 2 - minX * scale;
    if (tx > 40) tx = Math.min(tx, 40 + (W - (maxX - minX) * scale) / 2);
    ty = top + (H - (maxY - minY) * scale) / 2 - minY * scale;
    paint();
  }
  function zoomAt(f, px, py) {
    var ns = Math.max(0.2, Math.min(3, scale * f));
    tx = px - (px - tx) * ns / scale; ty = py - (py - ty) * ns / scale; scale = ns;
    paint();
  }
  // 讓節點在目前可視區（扣掉抽屜）內
  function ensureVisible(n) {
    var W = stage.clientWidth, H = stage.clientHeight, top = topH(), m = 14;
    var sx = tx + n.x * scale, sy = ty + n.y * scale, w = n.w * scale, h = n.h * scale;
    if (sx + w > W - m) tx -= sx + w - (W - m);
    sx = tx + n.x * scale;
    if (sx < m) tx += m - sx;
    if (sy + h > H - m) ty -= sy + h - (H - m);
    sy = ty + n.y * scale;
    if (sy < top) ty += top - sy;
    paint();
  }

  /* ---------- 抽屜 ---------- */
  function layoutStage() {
    if (!drOn) { stage.style.right = "0"; stage.style.bottom = "0"; return; }
    if (mq.matches) { stage.style.right = "0"; stage.style.bottom = drH >= innerHeight * 0.95 ? "0" : drH + "px"; }
    else { stage.style.bottom = "0"; stage.style.right = drW + "px"; }
  }
  function setSizes() {
    drawer.style.setProperty("--drw", drW + "px");
    drawer.style.setProperty("--drh", drH + "px");
  }
  function pathOf(n) {
    var a = [];
    for (var p = n.parent; p; p = p.parent) a.unshift(plain(p.d.t));
    return a.join(" › ");
  }
  // 切換「長在心智圖上的卡片」所屬格子（一次只留一格）
  function setCards(n) {
    if (sel && sel !== n) { sel.vOn = false; sel.el.classList.remove("sel"); }
    sel = n; n.vOn = true; n.el.classList.add("sel");
  }
  function hideCards() {
    if (!sel) return;
    sel.vOn = false; sel.el.classList.remove("sel"); sel = null;
  }
  function clickNode(n) {
    if (sel === n && n.vOn) {
      hideCards();
      if (drOn) closeDrawer();
      relayout(n, true);
      return;
    }
    setCards(n);
    if (drOn) { if (n.q.length) showDrawer(n); else { closeDrawer(); relayout(n, true, true); } }
    else relayout(n, true, true);
  }
  // 抽屜：麵包屑＋標題＋題目
  function showDrawer(n) {
    if (sel !== n || !n.vOn) setCards(n);
    var h = '<div class="dnote">';
    if (n.parent) h += '<div class="path">' + pathOf(n) + "</div>";
    h += "<h2>" + n.d.t + "</h2></div>";
    h += '<div class="qhead">練習題　' + n.q.length + " 題</div>";
    n.q.forEach(function (q, i) { h += qCard(q, i); });
    dBody.innerHTML = h;
    dBody.scrollTop = 0;
    updateNav();
    openDrawer();
    relayout(n, true, true);
  }
  function updateNav() {
    var i = qNodes.indexOf(sel), tot = qNodes.length;
    dNav.querySelector(".pv").disabled = !tot || (i <= 0 && i !== -1) ;
    dNav.querySelector(".nx").disabled = !tot || i === tot - 1;
    dNav.querySelector(".pos").textContent = i >= 0 ? "第 " + (i + 1) + " / " + tot + " 個考點" : tot + " 個考點";
  }
  function jump(dir) {
    if (!qNodes.length) return;
    var cur = sel ? nodes.indexOf(sel) : -1, k;
    var t = null;
    if (dir > 0) { for (k = cur + 1; k < nodes.length; k++) if (nodes[k].q.length) { t = nodes[k]; break; } }
    else { for (k = (cur < 0 ? nodes.length : cur) - 1; k >= 0; k--) if (nodes[k].q.length) { t = nodes[k]; break; } }
    if (!t) return;
    for (var p = t.parent; p; p = p.parent) p.open = true;
    setCards(t);
    showDrawer(t);
  }
  function openDrawer() {
    drOn = true;
    drawer.classList.add("on");
    document.body.classList.add("dr-on");
    layoutStage();
  }
  function closeDrawer() {
    if (!drOn) return;
    drOn = false;
    drawer.classList.remove("on");
    document.body.classList.remove("dr-on");
    drH = Math.round(innerHeight * 0.55);
    setSizes();
    layoutStage();
    updateNav();
  }
  function gripDrag() {
    var dragging = false;
    grip.addEventListener("pointerdown", function (e) {
      dragging = true; grip.setPointerCapture(e.pointerId); drawer.classList.add("nodrag"); e.preventDefault();
    });
    grip.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      if (mq.matches) drH = Math.max(0, Math.min(innerHeight, innerHeight - e.clientY));
      else drW = Math.max(300, Math.min(innerWidth * 0.8, innerWidth - e.clientX));
      setSizes(); layoutStage();
    });
    function up() {
      if (!dragging) return;
      dragging = false; drawer.classList.remove("nodrag");
      if (mq.matches) {
        var r = drH / innerHeight;
        if (r < 0.22) closeDrawer();
        else if (r > 0.75) drH = innerHeight;
        else if (r < 0.35) drH = Math.round(innerHeight * 0.4);
        setSizes(); layoutStage();
      }
    }
    grip.addEventListener("pointerup", up);
    grip.addEventListener("pointercancel", up);
  }

  function interact() {
    var pts = {}, pinch = null;
    stage.addEventListener("pointerdown", function (e) {
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("drag");
      animId++;
    });
    stage.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      var prev = pts[e.pointerId];
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) zoomAt(d / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
        pinch = d;
      } else { tx += e.clientX - prev.x; ty += e.clientY - prev.y; paint(); }
    });
    function up(e) { delete pts[e.pointerId]; pinch = null; if (!Object.keys(pts).length) stage.classList.remove("drag"); }
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", function (e) {
      e.preventDefault();
      var dy = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
      zoomAt(Math.exp(-dy * 0.0015), e.clientX, e.clientY);
    }, { passive: false });
    document.addEventListener("keydown", function (e) { if (e.key !== "Escape") return; if (drOn) closeDrawer(); else if (sel) { var s0 = sel; hideCards(); relayout(s0, true); } });
    window.addEventListener("resize", function () {
      if (!drOn) drH = Math.round(innerHeight * 0.55);
      setSizes(); layoutStage();
      if (!mq.matches) fit();
    });
  }

  // 講義 → 真題 → 改編 → 自編
  function srcRank(s) {
    s = String(s || "");
    if (/改編/.test(s)) return 2;
    if (/講義/.test(s)) return 0;
    if (/學測|分科|指考|段考|北北基|北聯|大考|歷屆|會考|模擬考/.test(s)) return 1;
    return 3;
  }

  function start(data) {
    document.title = (data.title || "心智圖") + "｜段考複習";
    document.getElementById("ttl").textContent = data.title || code;
    if (data.color) document.documentElement.style.setProperty("--cc", data.color);
    (R.qs[code] || []).forEach(function (q) {
      qmap[q.id] = q;
      (byNode[q.node] = byNode[q.node] || []).push(q);
    });
    Object.keys(byNode).forEach(function (k) {
      var arr = byNode[k].map(function (q, i) { return [q, i]; });
      arr.sort(function (a, b) {
        return srcRank(a[0].src) - srcRank(b[0].src) || (a[0].lv || 2) - (b[0].lv || 2) || a[1] - b[1];
      });
      byNode[k] = arr.map(function (x) { return x[0]; });
    });
    stage = document.getElementById("stage");
    world = document.getElementById("world");
    svg = document.getElementById("edges");
    drawer = document.getElementById("drawer");
    dBody = drawer.querySelector(".dbody");
    dNav = drawer.querySelector(".dnav");
    grip = drawer.querySelector(".grip");
    drW = Math.round(Math.max(340, innerWidth * 0.46));
    drH = Math.round(innerHeight * 0.55);
    setSizes();
    root = build(data.tree, null, 0);
    measure();
    relayout(null, false);
    fit(true);
    interact();
    gripDrag();
    bind(dBody, qmap);
    world.addEventListener("click", function (e) {
      var t = e.target;
      if (t.tagName === "IMG" && t.closest(".vcard")) lightbox(t.currentSrc || t.src, t.alt);
    });
    dNav.querySelector(".pv").onclick = function () { jump(-1); };
    dNav.querySelector(".nx").onclick = function () { jump(1); };
    drawer.querySelector(".dx").onclick = closeDrawer;
    updateNav();
    document.querySelectorAll("[data-act]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-act");
        if (a === "open") setAll(true);
        else if (a === "close") setAll(false);
        else if (a === "fit") fit();
        else if (a === "in") zoomAt(1.2, stage.clientWidth / 2, stage.clientHeight / 2);
        else if (a === "out") zoomAt(1 / 1.2, stage.clientWidth / 2, stage.clientHeight / 2);
      });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); relayout(null, false); fit(true); });
    var want = new URLSearchParams(location.search).get("n");
    if (want) nodes.forEach(function (n) {
      if (n.d.id === want) { for (var p = n.parent; p; p = p.parent) p.open = true; setCards(n); if (n.q.length && new URLSearchParams(location.search).get("d") === "1") showDrawer(n); else relayout(n, false, true); }
    });
  }

  R.initMap = function (c) {
    code = c;
    var msg = document.getElementById("msg");
    if (!c || !/^[\w-]+$/.test(c)) { msg.textContent = "缺少或不正確的圖代號"; msg.hidden = false; return; }
    R.load(c, "map", function (ok) {
      if (!ok) { msg.innerHTML = "這張心智圖還在準備中。<br><a href=\"index.html\">回首頁</a>"; msg.hidden = false; return; }
      R.load(c, "q", function () { start(R.maps[c]); });
    });
  };

  /* ---------- 清單頁 ---------- */
  R.initList = function (c) {
    var main = document.getElementById("list"), toc = document.getElementById("toc"), msg = document.getElementById("msg");
    if (!c || !/^[\w-]+$/.test(c)) { msg.textContent = "缺少或不正確的代號"; msg.hidden = false; return; }
    var cat = R.CATALOG[c] || {};
    document.getElementById("ttl").textContent = cat.title || c;
    document.title = (cat.title || c) + "｜段考複習";
    R.load(c, "q", function (ok) {
      if (!ok) { msg.innerHTML = "這份題目還在準備中。<br><a href=\"index.html\">回首頁</a>"; msg.hidden = false; return; }
      var qs = R.qs[c], groups = [], gm = {}, map = {};
      qs.forEach(function (q) {
        map[q.id] = q;
        var g = q.group || "其他";
        if (!gm[g]) { gm[g] = []; groups.push(g); }
        gm[g].push(q);
      });
      var h = "", t = '<div class="tochd">段落目錄　共 ' + qs.length + " 題</div><ol>";
      groups.forEach(function (g, gi) {
        h += '<section class="grp" id="g' + gi + '"><h2>' + g + '<small>' + gm[g].length + " 題</small></h2>";
        gm[g].forEach(function (q, i) { h += qCard(q, i); });
        h += "</section>";
        t += '<li><a href="#g' + gi + '">' + plain(g) + ' <small>' + gm[g].length + "</small></a></li>";
      });
      main.innerHTML = h;
      toc.innerHTML = t + "</ol>";
      toc.addEventListener("click", function (e) { if (e.target.closest("a")) document.body.classList.remove("toc-on"); });
      document.getElementById("tocbtn").onclick = function () { document.body.classList.toggle("toc-on"); };
      bind(main, map);
    });
  };

  /* ---------- 首頁 ---------- */
  R.initIndex = function () {
    var cards = document.querySelectorAll("[data-code]");
    [].forEach.call(cards, function (card) {
      var c = card.getAttribute("data-code"), cat = R.CATALOG[c], isList = cat.page === "list.html";
      function done() {
        var q = R.qs[c], m = R.maps[c];
        var ttl = (m && m.title) || cat.title;
        card.querySelector(".ct").textContent = ttl;
        if (m && m.color) card.style.setProperty("--cc", m.color);
        var cnt = card.querySelector(".cn");
        if (q && q.length && (isList || m)) {
          cnt.textContent = q.length + " 題";
          card.classList.add("ready");
          card.href = cat.page + "?m=" + c;
          card.removeAttribute("aria-disabled");
        } else {
          cnt.textContent = "準備中";
          card.classList.add("soon");
          card.setAttribute("aria-disabled", "true");
        }
      }
      var pending = isList ? 1 : 2;
      function one() { if (--pending === 0) done(); }
      if (!isList) R.load(c, "map", one);
      R.load(c, "q", one);
      card.addEventListener("click", function (e) { if (card.classList.contains("soon") || !card.getAttribute("href")) e.preventDefault(); });
    });
  };
})();
