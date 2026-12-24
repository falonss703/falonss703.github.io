/* The contour map at the top of the homepage: gradient descent on a slowly shifting
   loss surface. Paths first stall in false minima (shortcuts); the surface is then
   repaired there, and the same paths run on to the real minimum. It plays once, then rests; coming back to the top plays it again.
   To remove it: delete the .terrain element in _layouts/default.html. */
(function () {
  'use strict';

  /* ---------- Settings ---------- */

  // Positions and sizes are fractions of the map: [x, y, width, height, depth or rise].
  var GOAL = [0.7, 0.47, 0.06, 0.34, -0.4];
  var TRAPS = [[0.3, 0.5, 0.05, 0.3, -0.42], [0.885, 0.38, 0.036, 0.26, -0.3], [0.515, 0.33, 0.034, 0.24, -0.28]];
  var HILLS = [[0.204, 0.044, 0.06, 0.204, 0.353], [0.417, 1.242, 0.071, 0.201, 0.36], [0.652, 0.087, 0.049, 0.23, 0.359],
    [0.789, 0.852, 0.061, 0.274, 0.36], [0.996, 0.172, 0.04, 0.322, 0.36], [0.061, 1.195, 0.06, 0.299, 0.36], [0.367, -0.111, 0.062, 0.2, 0.36]];
  var STARTS = [ // where the five paths begin, in odd and even rounds
    [[0.085, 0.4], [0.225, 0.12], [0.46, 0.68], [0.95, 0.32], [0.79, 0.14]],
    [[0.03, 0.24], [0.24, 0.72], [0.43, 0.2], [0.965, 0.66], [0.61, 0.7]]
  ];
  var ROUND = 32;             // seconds from one round to the next
  var REST = 20;              // when the map comes to rest in each round
  var REPAIR = [6, 9];        // when the false minima are flattened
  var SOLVED = 14;            // by now every path has arrived
  var PATH = '#00369f', LINE = '#224b8d', MARK = '#6b7378';

  /* ---------- State ---------- */

  var canvas = document.querySelector('.terrain canvas');
  var ctx = canvas && canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;

  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  var still = reduced.matches; // kept as a flag: reading .matches every frame makes Chrome skip the change event
  var W, H, dpr, cell, cols, rows, interval;   // canvas size, grid, contour spacing
  var bowl, ground, shown;                     // height fields: fixed part, surface, surface + cursor
  var lines, low, high;                        // contour lines by level, height range
  var paths, wells, trunk, round = -1;
  var time = 0, endTime = REST, lastFrame = 0, lastSolve = 0, request = 0, visible = true;
  var cursor = { on: false, lift: 0, x: 0, y: 0, toX: 0, toY: 0, moved: 0 }, probe = null;

  function clamp(v, top) { return Math.min(top, Math.max(0, v)); }
  function ease(from, to, v) { v = clamp((v - from) / (to - from), 1); return v * v * (3 - 2 * v); }

  /* ---------- Surface ---------- */

  function bell(size, scale, centre, spread, gain) {
    var out = new Float32Array(size), i, d;
    for (i = 0; i < size; i++) { d = (i * scale - centre) / spread; out[i] = gain * Math.exp(-d * d / 2); }
    return out;
  }
  function wave(size, scale, centre, rate, shift, gain) {
    var out = new Float32Array(size), i;
    for (i = 0; i < size; i++) out[i] = gain * Math.sin((i * scale - centre) * rate + shift);
    return out;
  }
  // Every feature is a column profile times a row profile, which keeps a full solve cheap.
  function add(field, across, down) {
    for (var j = 0; j < rows; j++) {
      var d = down[j], q = j * cols;
      if (Math.abs(d) > 1e-4) for (var i = 0; i < cols; i++) field[q + i] += across[i] * d;
    }
  }
  function addBell(field, b, dx, dy, gain) {
    add(field, bell(cols, cell / W, b[0] + dx, b[2], 1), bell(rows, cell / H, b[1] + dy, b[3], b[4] * gain));
  }

  function solveGround(trapDepth) {
    var w = Math.PI * time / ROUND, sx = cell / W, sy = cell / H, quarter = Math.PI / 2;
    ground.set(bowl);
    [[0.032, 21, 2.56, w], [0.018, 37, -4.8, -w]].forEach(function (r) { // sin(a + b), split by axis
      add(ground, wave(cols, sx, GOAL[0], r[1], r[3], r[0]), wave(rows, sy, GOAL[1], r[2], quarter, 1));
      add(ground, wave(cols, sx, GOAL[0], r[1], r[3] + quarter, r[0]), wave(rows, sy, GOAL[1], r[2], 0, 1));
    });
    addBell(ground, GOAL, 0, 0, 1);
    HILLS.forEach(function (h, n) {
      n++;
      addBell(ground, h, 0.012 * Math.sin(2 * w + n * 2.1), 0.07 * Math.sin((1 + n % 2) * w + n * 1.3), 1);
    });
    if (trapDepth > 0) TRAPS.forEach(function (h) { addBell(ground, h, 0, 0, trapDepth); });
  }

  function heightAt(x, y) {
    x = clamp(x / cell, cols - 1.01); y = clamp(y / cell, rows - 1.01);
    var i = x | 0, j = y | 0, q = j * cols + i;
    x -= i; y -= j;
    return (ground[q] * (1 - x) + ground[q + 1] * x) * (1 - y) + (ground[q + cols] * (1 - x) + ground[q + cols + 1] * x) * y;
  }

  // Marching squares: collect the line segments of every contour level.
  function solveContours() {
    var i, j, k, n, q;
    shown.set(ground);
    if (cursor.lift > 0.01) addBell(shown, [cursor.x / W, cursor.y / H, 50 / W, 36 / H, 0.24], 0, 0, cursor.lift);
    low = Infinity; high = -Infinity; lines = {};
    for (q = 0; q < shown.length; q++) { if (shown[q] < low) low = shown[q]; if (shown[q] > high) high = shown[q]; }
    for (j = 0; j < rows - 1; j++) for (i = 0; i < cols - 1; i++) {
      q = j * cols + i;
      var a = shown[q], b = shown[q + 1], c = shown[q + cols], d = shown[q + cols + 1], x = i * cell, y = j * cell;
      var top = Math.max(a, b, c, d);
      for (k = Math.ceil(Math.min(a, b, c, d) / interval); k * interval < top; k++) {
        var v = k * interval, line = lines[k] || (lines[k] = new Path2D()), p = [];
        if (a > v !== b > v) p.push(x + cell * (v - a) / (b - a), y);
        if (b > v !== d > v) p.push(x + cell, y + cell * (v - b) / (d - b));
        if (c > v !== d > v) p.push(x + cell * (v - c) / (d - c), y + cell);
        if (a > v !== c > v) p.push(x, y + cell * (v - a) / (c - a));
        // at a saddle, the centre decides which way the two lines pass
        if (p.length === 8 && a + b + c + d > 4 * v !== a > v) p.push(p.shift(), p.shift());
        for (n = 0; n < p.length; n += 4) { line.moveTo(p[n], p[n + 1]); line.lineTo(p[n + 2], p[n + 3]); }
      }
    }
  }

  /* ---------- Descent ---------- */

  // Walk downhill with a little momentum. Returns a flat [x, y, x, y, ...] line.
  // With join, the walk is drawn into known wells and merges into earlier paths.
  function descend(x, y, join) {
    var out = [x, y], vx = 0, vy = 0, stride = 3, steps = 0, reach = W < 600 ? 18 : 30, i, n;
    while (stride > 0.3 && steps++ < 900) {
      var gx = heightAt(x - cell, y) - heightAt(x + cell, y), gy = 0.6 * (heightAt(x, y - cell) - heightAt(x, y + cell));
      var m = Math.hypot(gx, gy) || 1e-6, d;
      gx /= m; gy /= m;
      if (join) for (i = 0; i < wells.length; i++) {
        var w = wells[i];
        if (!w.open || (d = Math.hypot(w.x - x, w.y - y)) >= reach) continue;
        if (d < 4) { out.push(w.x, w.y); out.well = i; return out; }
        m = 2.5 * (1 - d / reach); gx += m * (w.x - x) / d; gy += m * (w.y - y) / d;
        m = Math.hypot(gx, gy) || 1; gx /= m; gy /= m;
      }
      if (vx * gx + vy * gy < 0) { stride *= 0.55; vx = gx; vy = gy; }
      vx += (gx - vx) * 0.22; vy += (gy - vy) * 0.22;
      m = Math.hypot(vx, vy) || 1; x += vx / m * stride; y += vy / m * stride;
      out.push(x, y);
      var met = join && trunk[(x >> 2) + ',' + (y >> 2)];
      if (met && met.dx * vx + met.dy * vy > 0.96 * m) { // same way, same place: share one line from here
        var ox = x - met.line[met.at], oy = y - met.line[met.at + 1];
        for (n = met.at + 2; n < met.line.length; n += 2) {
          m = 1 - ease(0, 80, n - met.at);
          out.push(met.line[n] + ox * m, met.line[n + 1] + oy * m);
        }
        out.well = met.line.well;
        return out;
      }
    }
    return out;
  }
  // Rounds off corners without moving either end.
  function smooth(line, passes) {
    while (passes--) for (var c = 0; c < 2; c++) {
      var before = line[c];
      for (var n = 2 + c; n < line.length - 2; n += 2) {
        var own = line[n];
        line[n] = (before + 2 * own + line[n + 2]) / 4;
        before = own;
      }
    }
    return line;
  }
  // Same line, one point every 3px, so progress along it means the same after every solve.
  function even(line) {
    var out = [line[0], line[1]], due = 3, n;
    for (n = 2; n < line.length; n += 2) {
      var x = line[n - 2], y = line[n - 1], dx = line[n] - x, dy = line[n + 1] - y, length = Math.hypot(dx, dy);
      for (; due <= length; due += 3) out.push(x + dx * due / length, y + dy * due / length);
      due -= length;
    }
    out.push(line[line.length - 2], line[line.length - 1]);
    out.well = line.well;
    return out;
  }
  function route(x, y) { return even(smooth(descend(x, y, true), 12)); }
  function remember(line) {
    for (var n = 0; n < line.length - 2; n += 2) {
      var dx = line[n + 2] - line[n], dy = line[n + 3] - line[n + 1], m = Math.hypot(dx, dy) || 1, key = (line[n] >> 2) + ',' + (line[n + 1] >> 2);
      trunk[key] = trunk[key] || { line: line, at: n, dx: dx / m, dy: dy / m };
    }
  }

  // Ease a drawn path toward its solved shape and let its head run along it.
  function advance(path, dt) {
    var goal = path.goal, now = path.now, k = 1 - Math.exp(-dt * 7), n, length = goal.length / 2 - 1;
    for (n = 0; n < goal.length; n++) now[n] = n < now.length && n < path.head * 2 + 4 ? now[n] + (goal[n] - now[n]) * k : goal[n];
    now.length = goal.length;
    smooth(now, 1);
    var left = length - path.head;
    path.head += left > 0 ? Math.min(left, (W / 9 + 40) * dt * Math.min(1, 0.12 + left / 50)) : left * k;
    path.arrived = left < 1.5;
  }

  /* ---------- Drawing ---------- */

  function stroke(colour, width, shape) {
    ctx.strokeStyle = colour; ctx.lineWidth = width;
    if (shape) ctx.stroke(shape); else ctx.stroke();
  }
  function dot(x, y, r, fill, outline) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill();
    if (outline) stroke(outline, 1.2);
  }
  // All white casings go down before any line, so merging paths join instead of cutting each other.
  function drawPaths(list, alpha, width) {
    ctx.globalAlpha = alpha; ctx.lineJoin = ctx.lineCap = 'round';
    list = list.filter(function (p) { return p.head >= 1; });
    [true, false].forEach(function (casing) {
      list.forEach(function (p) {
        var end = Math.floor(p.head), now = p.now, n;
        ctx.beginPath(); ctx.moveTo(now[0], now[1]);
        for (n = 1; n <= end; n++) ctx.lineTo(now[n * 2], now[n * 2 + 1]);
        if (casing) { stroke('#fff', width + 2.6); return; }
        stroke(PATH, width);
        dot(now[0], now[1], 2.6, '#fff', PATH);
        if (!p.arrived) dot(now[end * 2], now[end * 2 + 1], 3.2, PATH, '#fff');
      });
    });
  }

  // finished = true draws the composed, solved picture in one go
  function draw(dt, finished) {
    var clock = time % ROUND, number = Math.floor(time / ROUND), begin = number ? 2.2 : 0.5;
    var trapDepth = (number ? ease(0, 2, clock) : 1) * (1 - ease(REPAIR[0], REPAIR[1], clock));
    var fade = 1 - ease(ROUND - 2, ROUND - 0.4, clock), home = 0;
    var fresh = number !== round || finished;
    if (number !== round) {
      round = number;
      paths = STARTS[number % 2].map(function (s) { return { start: s, now: [], goal: null, head: 0 }; });
      wells = [GOAL].concat(TRAPS).map(function (h) { return { x: h[0] * W, y: h[1] * H, open: true }; });
    }
    // the surface moves slowly, so it is solved about 20 times a second at most
    if (fresh || lastFrame - lastSolve > 48) {
      lastSolve = lastFrame;
      if (time !== ground.time || finished) {
        ground.time = time;
        solveGround(trapDepth);
        wells.forEach(function (w, n) { // a trap that no longer holds is closed
          var h = n ? TRAPS[n - 1] : GOAL, line = descend(h[0] * W, h[1] * H), x = line[line.length - 2], y = line[line.length - 1];
          w.open = !n || (trapDepth > 0.02 && Math.hypot(x - h[0] * W, y - h[1] * H) < 12 + W * 0.015);
          if (w.open) { w.x = x; w.y = y; }
        });
        trunk = {};
        paths.forEach(function (p) { p.goal = route(p.start[0] * W, p.start[1] * H); remember(p.goal); });
        if (probe) probe.goal = route(probe.x, probe.y);
      }
      solveContours();
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    var rise = finished || number ? 1 : 1 - Math.pow(1 - Math.min(1, clock / 2.4), 2);
    for (var k in lines) {
      ctx.globalAlpha = ease(0, 0.25, rise * 1.25 - (k * interval - low) / (high - low)) * (k % 5 ? 0.32 : 0.58);
      stroke(LINE, k % 5 ? 0.8 : 1.1, lines[k]);
    }
    paths.forEach(function (p, n) {
      if (finished) { p.now = p.goal.slice(); p.head = p.goal.length / 2 - 1; p.arrived = true; }
      else if (clock >= begin + n * 0.22) advance(p, dt);
      if (p.arrived && p.goal.well === 0) home++;
    });
    if (probe && probe.alpha > 0.02) { advance(probe, dt * 1.6); drawPaths([probe], probe.alpha * 0.8, 1.2); }
    drawPaths(paths, fade, 1.5);
    wells.forEach(function (w, n) {
      var grown = finished ? 1 : ease(begin + 1, begin + 1.8, clock);
      if (n && !grown) return;
      ctx.globalAlpha = n ? fade : 1;
      if (!n) { dot(w.x, w.y, 7.5, '#fff', PATH); dot(w.x, w.y, 2 + home * 0.3, PATH); }
      else if (w.open) dot(w.x, w.y, 4 * grown, '#fff', MARK);
      else {
        ctx.beginPath(); ctx.moveTo(w.x - 3, w.y - 3); ctx.lineTo(w.x + 3, w.y + 3); ctx.moveTo(w.x + 3, w.y - 3); ctx.lineTo(w.x - 3, w.y + 3);
        stroke(MARK, 1.2);
      }
    });
  }

  /* ---------- Cursor: the ground lifts under it; pause, and a path descends from there ---------- */

  function moveCursor(dt, now) {
    var k = 1 - Math.exp(-dt * 6), paused = cursor.on && now - cursor.moved > 160;
    cursor.x += (cursor.toX - cursor.x) * k; cursor.y += (cursor.toY - cursor.y) * k;
    cursor.lift += ((cursor.on ? 1 : 0) - cursor.lift) * k * 0.7;
    if (probe) {
      var here = paused && Math.hypot(probe.x - cursor.toX, probe.y - cursor.toY) < 6;
      probe.alpha += ((here ? 1 : 0) - probe.alpha) * (1 - Math.exp(-dt * 8));
      if (!here && probe.alpha < 0.03) probe = null;
    }
    if (paused && !probe && wells) {
      probe = { x: cursor.toX, y: cursor.toY, now: [], head: 0, alpha: 0.1 };
      probe.goal = route(probe.x, probe.y);
    }
  }
  function cursorBusy(now) {
    return cursor.on ? now - cursor.moved < 1200 || !probe || !probe.arrived : cursor.lift > 0.01 || !!probe;
  }
  function track(e) {
    var box = canvas.getBoundingClientRect(), y = e.clientY - box.top;
    // mouse only: a touch that starts here is a scroll. 54px is the sticky masthead.
    var on = e.type === 'pointermove' && e.pointerType === 'mouse' && e.clientY > 54 && y < H * 0.85;
    if (on) {
      if (cursor.lift < 0.05) { cursor.x = e.clientX; cursor.y = y; }
      cursor.toX = e.clientX; cursor.toY = y; cursor.moved = performance.now();
    }
    if (on || cursor.on) { cursor.on = on; run(); }
  }
  function release() { if (cursor.on) { cursor.on = false; run(); } }

  /* ---------- Running: only while visible, moving and welcome ---------- */

  function run() {
    var active = time < endTime || cursorBusy(performance.now());
    if (!request && active && visible && !document.hidden && !still) request = requestAnimationFrame(frame);
  }
  function frame(now) {
    request = 0;
    var gap = now - lastFrame, clock = time % ROUND, busy = cursorBusy(now);
    // paths run at full rate; the slow drift afterwards needs far fewer frames
    if (gap > (busy ? 30 : clock < SOLVED || clock > ROUND - 2 ? 15 : 80)) {
      lastFrame = now; gap = Math.min(gap, 200) / 1000;
      if (time < endTime) time += gap * Math.max(0.1, Math.min(1, (endTime - time) / 3)); // slows into rest
      if (busy || cursor.on) moveCursor(gap, now);
      draw(gap, false);
    }
    run();
  }
  function settle() { // jump to the solved picture of the current round
    var start = Math.floor(time / ROUND) * ROUND;
    time = Math.min(start + REST, Math.max(time, start + SOLVED));
    cursor.on = false; cursor.lift = 0; probe = null; round = -1;
    draw(0, true);
  }

  function measure(e) {
    var w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.min(2, window.devicePixelRatio || 1), i, j;
    if (!w || (w === W && h === H && ratio === dpr)) return;
    W = w; H = h; dpr = ratio;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    cell = W < 600 ? 3 : W < 1600 ? 4 : 5;
    interval = W < 600 ? 0.085 : 0.058;
    cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1;
    bowl = new Float32Array(cols * rows); ground = new Float32Array(cols * rows); shown = new Float32Array(cols * rows);
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
      var dx = i * cell / W - GOAL[0], y = j * cell / H - GOAL[1], dy = y * 0.16;
      bowl[j * cols + i] = 1.35 * Math.sqrt(dx * dx + dy * dy + 0.002) + 2.2 * y * y * y * y;
    }
    if (e || still) settle(); // resized, or no animation wanted
  }

  measure();
  run();
  var resizing;
  addEventListener('resize', function (e) { clearTimeout(resizing); resizing = setTimeout(function () { measure(e); run(); }, 120); });
  addEventListener('pointermove', track);
  addEventListener('scroll', release, { passive: true });
  document.documentElement.addEventListener('pointerleave', release);
  document.addEventListener('visibilitychange', run);
  var onReduced = function (e) { still = e.matches; if (still) settle(); run(); };
  if (reduced.addEventListener) reduced.addEventListener('change', onReduced); else reduced.addListener(onReduced);
  if (window.IntersectionObserver) new IntersectionObserver(function (entries) {
    var now = entries[entries.length - 1].isIntersecting;
    if (now && !visible && time >= endTime) { // back at the top: play it once more
      time = (Math.floor(time / ROUND) + 1) * ROUND - 2;
      endTime = time + 2 + REST;
    }
    visible = now;
    if (!visible) release();
    run();
  }).observe(canvas);
})();
