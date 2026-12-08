/* ==========================================================================
   The home page's live level: Behavior 2D's demo level, drawn from its real
   baked NavMesh (level-data.js), with a few of the demo's characters walking
   their routes. Guards' vision cones are clipped by the walls and turn bright
   when they spot the player, as in the package.

   Pure SVG, no libraries. Pauses when off-screen, when the visitor presses
   Pause, or for anyone who prefers reduced motion (one still frame instead).
   ========================================================================== */
(function () {
  "use strict";

  const stage = document.getElementById("level-stage");
  const NAV = window.LEVEL_NAVMESH;
  if (!stage || !NAV) return;

  const NS = "http://www.w3.org/2000/svg";
  const C = {
    floor: "#141924", wall: "#3A4359", wallEdge: "#56617D",
    guard: "#FF6B5E", sentry: "#C28CFF", coward: "#FFD94D", wanderer: "#5EB8FF",
    follower: "#6EE07A", patroller: "#4DE6CC", player: "#F2F2F2",
  };

  // Walls as [centre x, centre y, width, height], copied from the demo scene builder.
  const WALLS = [
    [0, 9.25, 33, 0.5], [0, -9.25, 33, 0.5], [-16.25, 0, 0.5, 19], [16.25, 0, 0.5, 19],
    [0, 0, 4, 2], [-8, -5.5, 0.5, 7], [-12.5, 3.5, 7, 0.5], [-3.5, 5, 3, 0.5], [4, 5.5, 0.5, 3],
    [-4, -5.5, 1, 1], [9, 3, 0.5, 2.5], [12.5, -1.5, 2.5, 0.5], [7, -4, 0.5, 2], [12, 6, 2, 0.5],
  ];
  const COVERS = [[8.4, 3], [9.6, 3], [12.5, -0.9], [12.5, -2.1], [6.4, -4], [7.6, -4], [12, 6.6], [12, 5.4], [0, 1.6], [0, -1.6], [-2.6, 0], [2.6, 0]];

  // Who walks where (metres per second). Routes avoid the walls.
  const AGENTS = [
    // The player's loop takes exactly as long as guard A's, starting 9 m in, so the guard
    // spots the player a couple of seconds after the page loads and again every 16 seconds.
    { id: "player", color: C.player, r: 0.4, syncWith: "guardA", phase: 9, closed: true,
      route: [[-14, -6.5], [-14, 1], [-6.8, 0.2], [-9.8, -1.2], [-10, -6.5]] },
    { id: "follower", color: C.follower, r: 0.36, follow: "player", gap: 1.6 },
    { id: "guardA", color: C.guard, r: 0.45, speed: 1.9, closed: true, vision: { fov: 90, range: 6 },
      route: [[5, 2.8], [-5, 2.8], [-5, -2.8], [5, -2.8]], showRoute: true },
    { id: "guardB", color: C.guard, r: 0.45, speed: 1.7, closed: false, vision: { fov: 90, range: 6 },
      route: [[-14, 6.5], [-7, 7.5], [1, 7.5]], showRoute: true },
    { id: "patroller", color: C.patroller, r: 0.42, speed: 1.6, closed: true,
      route: [[2.5, -4.5], [2.5, -7.8], [10.5, -7.8], [10.5, -4.2], [7.9, -5.7], [6.1, -5.7]], showRoute: true },
    { id: "wanderer", color: C.wanderer, r: 0.4, speed: 1.1, closed: false,
      route: [[10, 8], [14.5, 8], [14.5, 2.6]] },
    { id: "sentry", color: C.sentry, r: 0.45, at: [-2, -7], look: { base: 90, swing: 55, period: 7 }, hearing: 5 },
    { id: "coward", color: C.coward, r: 0.4, at: [9.75, 3.5], look: { base: 0, swing: 25, period: 5 } },
  ];

  /* ---------- Helpers ---------- */
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const f = (n) => n.toFixed(3);
  const pts = (list) => list.map((p) => f(p[0]) + "," + f(p[1])).join(" ");

  // Distance along a ray to the first wall it hits, or max.
  function castRay(o, d, max) {
    let best = max;
    for (let w = 0; w < WALLS.length; w++) {
      const [cx, cy, ww, hh] = WALLS[w];
      let t0 = 0, t1 = best, miss = false;
      const axes = [[o[0], d[0], cx - ww / 2, cx + ww / 2], [o[1], d[1], cy - hh / 2, cy + hh / 2]];
      for (let a = 0; a < 2; a++) {
        const [oa, da, lo, hi] = axes[a];
        if (Math.abs(da) < 1e-9) { if (oa < lo || oa > hi) { miss = true; break; } continue; }
        let ta = (lo - oa) / da, tb = (hi - oa) / da;
        if (ta > tb) { const s = ta; ta = tb; tb = s; }
        if (ta > t0) t0 = ta;
        if (tb < t1) t1 = tb;
        if (t0 > t1) { miss = true; break; }
      }
      if (!miss && t0 < best) best = t0;
    }
    return best;
  }

  function cone(o, facing, fov, range) {
    const poly = [o];
    for (let a = -fov / 2; a <= fov / 2 + 0.01; a += 2) {
      const r = (facing + a) * Math.PI / 180;
      const d = [Math.cos(r), Math.sin(r)];
      const t = castRay(o, d, range);
      poly.push([o[0] + d[0] * t, o[1] + d[1] * t]);
    }
    return poly;
  }

  function canSee(o, facing, v, target) {
    const dx = target[0] - o[0], dy = target[1] - o[1];
    const dist = Math.hypot(dx, dy);
    if (dist > v.range) return false;
    let diff = Math.atan2(dy, dx) * 180 / Math.PI - facing;
    diff = ((diff + 540) % 360) - 180;
    if (Math.abs(diff) > v.fov / 2) return false;
    return castRay(o, [dx / dist, dy / dist], dist) >= dist - 0.01;
  }

  // Precompute route lengths so a distance s maps to a point and a heading.
  function prepare(a) {
    if (!a.route) return;
    const list = a.closed ? a.route.concat([a.route[0]]) : a.route;
    const segs = [];
    let total = 0;
    for (let i = 0; i < list.length - 1; i++) {
      const len = Math.hypot(list[i + 1][0] - list[i][0], list[i + 1][1] - list[i][1]);
      segs.push({ a: list[i], b: list[i + 1], len: len, start: total });
      total += len;
    }
    a.segs = segs;
    a.total = total;
  }
  function sample(a, s) {
    let back = false;
    if (a.closed) {
      s = ((s % a.total) + a.total) % a.total;
    } else {
      const cycle = 2 * a.total;
      s = ((s % cycle) + cycle) % cycle;
      if (s > a.total) { s = cycle - s; back = true; }
    }
    for (let i = 0; i < a.segs.length; i++) {
      const g = a.segs[i];
      if (s <= g.start + g.len || i === a.segs.length - 1) {
        const t = g.len ? Math.min(1, (s - g.start) / g.len) : 0;
        const p = [g.a[0] + (g.b[0] - g.a[0]) * t, g.a[1] + (g.b[1] - g.a[1]) * t];
        let h = Math.atan2(g.b[1] - g.a[1], g.b[0] - g.a[0]) * 180 / Math.PI;
        if (back) h += 180;
        return { p: p, h: h };
      }
    }
    return { p: a.route[0], h: 0 };
  }
  function turnTowards(cur, target, maxStep) {
    let d = ((target - cur + 540) % 360) - 180;
    if (Math.abs(d) <= maxStep) return target;
    return cur + Math.sign(d) * maxStep;
  }

  /* ---------- Static drawing ---------- */
  const svg = el("svg", {
    viewBox: "-16.5 -9.5 33 19",
    role: "img",
    "aria-labelledby": "level-title",
    preserveAspectRatio: "xMidYMid meet",
  });
  el("title", { id: "level-title" }, svg).textContent =
    "Animated top-down level from the Behavior 2D demo: guards patrol with vision cones, a patroller walks round a wall, and a companion follows the player.";
  const defs = el("defs", {}, svg);
  const clip = el("clipPath", { id: "lv-floor" }, defs);
  el("rect", { x: -16, y: -9, width: 32, height: 18 }, clip);
  const blur = el("filter", { id: "lv-shadow", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feGaussianBlur", { stdDeviation: 0.22 }, blur);

  // Soft glow behind each agent: one radial gradient per colour.
  const glowIds = {};
  AGENTS.forEach(function (a) {
    if (glowIds[a.color]) return;
    const id = "lv-glow-" + Object.keys(glowIds).length;
    const g = el("radialGradient", { id: id }, defs);
    el("stop", { offset: "0", "stop-color": a.color, "stop-opacity": "0.45" }, g);
    el("stop", { offset: "1", "stop-color": a.color, "stop-opacity": "0" }, g);
    glowIds[a.color] = id;
  });

  // World units with y up.
  const world = el("g", { transform: "scale(1,-1)" }, svg);
  el("rect", { x: -16, y: -9, width: 32, height: 18, fill: C.floor }, world);

  const nav = el("g", { fill: "rgba(77,230,204,0.05)", stroke: "rgba(77,230,204,0.2)", "stroke-width": 0.028, "stroke-linejoin": "round" }, world);
  for (let i = 0; i < NAV.i.length; i += 3) {
    el("polygon", { points: pts([NAV.v[NAV.i[i]], NAV.v[NAV.i[i + 1]], NAV.v[NAV.i[i + 2]]]) }, nav);
  }

  const shadows = el("g", { fill: "rgba(0,0,0,0.55)", filter: "url(#lv-shadow)" }, world);
  const walls = el("g", { fill: C.wall, stroke: C.wallEdge, "stroke-width": 0.04 }, world);
  WALLS.forEach(function ([cx, cy, w, h]) {
    el("rect", { x: cx - w / 2 + 0.12, y: cy - h / 2 - 0.16, width: w, height: h }, shadows);
    el("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h }, walls);
  });

  const routes = el("g", { fill: "none", "stroke-width": 0.06, "stroke-dasharray": "0.25 0.2", "stroke-linecap": "round" }, world);
  AGENTS.forEach(function (a) {
    if (!a.showRoute) return;
    const list = a.closed ? a.route.concat([a.route[0]]) : a.route;
    el("polyline", { points: pts(list), stroke: a.color, "stroke-opacity": 0.32 }, routes);
    a.route.forEach(function (p) {
      el("rect", { x: p[0] - 0.12, y: p[1] - 0.12, width: 0.24, height: 0.24, fill: a.color, "fill-opacity": 0.5,
        stroke: "none", transform: "rotate(45 " + p[0] + " " + p[1] + ")" }, routes);
    });
  });

  const covers = el("g", {}, world);
  COVERS.forEach(function (c) {
    el("circle", { cx: c[0], cy: c[1], r: 0.16, fill: "none", stroke: "rgba(255,255,255,0.4)", "stroke-width": 0.04 }, covers);
    el("circle", { cx: c[0], cy: c[1], r: 0.06, fill: "rgba(255,255,255,0.55)" }, covers);
  });

  const fx = el("g", { "clip-path": "url(#lv-floor)" }, world);
  AGENTS.forEach(function (a) {
    if (a.hearing) {
      el("circle", { cx: a.at[0], cy: a.at[1], r: a.hearing, fill: "none", stroke: a.color, "stroke-opacity": 0.4,
        "stroke-width": 0.05, "stroke-dasharray": "0.18 0.14" }, fx);
    }
  });

  /* ---------- Moving parts ---------- */
  const sightLines = el("g", {}, world);
  const bodies = el("g", {}, world);
  AGENTS.forEach(function (a, n) {
    prepare(a);
    if (a.vision) {
      const id = "lv-cone-" + n;
      a.grad = el("radialGradient", { id: id, gradientUnits: "userSpaceOnUse", r: a.vision.range, cx: 0, cy: 0 }, defs);
      a.stop0 = el("stop", { offset: "0", "stop-color": a.color, "stop-opacity": "0.32" }, a.grad);
      el("stop", { offset: "1", "stop-color": a.color, "stop-opacity": "0.03" }, a.grad);
      a.cone = el("polygon", { fill: "url(#" + id + ")", stroke: a.color, "stroke-opacity": 0.7, "stroke-width": 0.05, "stroke-linejoin": "round" }, fx);
      a.sight = el("line", { stroke: a.color, "stroke-width": 0.07, "stroke-dasharray": "0.3 0.18", "stroke-linecap": "round", opacity: 0 }, sightLines);
    }
    a.node = el("g", {}, bodies);
    el("circle", { cx: 0, cy: 0, r: a.r * 2.4, fill: "url(#" + glowIds[a.color] + ")" }, a.node);
    a.turn = el("g", {}, a.node);
    el("circle", { cx: 0, cy: 0, r: a.r, fill: a.color }, a.turn);
    el("polygon", { points: pts([[a.r * 1.55, 0], [a.r * 0.85, a.r * 0.45], [a.r * 0.85, -a.r * 0.45]]), fill: a.color }, a.turn);
    el("circle", { cx: 0, cy: 0, r: a.r * 0.42, fill: "rgba(255,255,255,0.35)" }, a.turn);
    a.facing = null;
  });

  stage.appendChild(svg);

  const byId = {};
  AGENTS.forEach(function (a) { byId[a.id] = a; });
  AGENTS.forEach(function (a) {
    if (a.syncWith) { const b = byId[a.syncWith]; a.speed = a.total / (b.total / b.speed); }
  });

  function update(t, dt) {
    // Positions and headings.
    AGENTS.forEach(function (a) {
      let target;
      if (a.route) {
        const s = sample(a, t * a.speed + (a.phase || 0));
        a.pos = s.p; target = s.h;
      } else if (a.follow) {
        const lead = byId[a.follow];
        const s = sample(lead, t * lead.speed + (lead.phase || 0) - a.gap);
        a.pos = s.p; target = s.h;
      } else {
        a.pos = a.at;
        target = a.look.base + Math.sin(t * 2 * Math.PI / a.look.period) * a.look.swing;
      }
      a.facing = a.facing === null ? target : turnTowards(a.facing, target, 240 * dt);
    });

    // Vision: cones clipped by the walls, brighter while the player is in sight.
    const player = byId.player.pos;
    AGENTS.forEach(function (a) {
      if (!a.vision) return;
      const seen = canSee(a.pos, a.facing, a.vision, player);
      a.cone.setAttribute("points", pts(cone(a.pos, a.facing, a.vision.fov, a.vision.range)));
      a.grad.setAttribute("cx", f(a.pos[0]));
      a.grad.setAttribute("cy", f(a.pos[1]));
      a.stop0.setAttribute("stop-opacity", seen ? "0.6" : "0.32");
      a.cone.setAttribute("stroke-opacity", seen ? "1" : "0.7");
      a.sight.setAttribute("opacity", seen ? "0.9" : "0");
      if (seen) {
        a.sight.setAttribute("x1", f(a.pos[0])); a.sight.setAttribute("y1", f(a.pos[1]));
        a.sight.setAttribute("x2", f(player[0])); a.sight.setAttribute("y2", f(player[1]));
      }
    });

    AGENTS.forEach(function (a) {
      a.node.setAttribute("transform", "translate(" + f(a.pos[0]) + " " + f(a.pos[1]) + ")");
      a.turn.setAttribute("transform", "rotate(" + f(a.facing) + ")");
    });
  }

  /* ---------- Loop, pause and visibility ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const button = document.getElementById("level-toggle");
  let t = 1;              // a guard spots the player about 2.5 seconds in
  let last = null;
  let raf = 0;
  let onScreen = true;
  let userPaused = false;

  function frame(now) {
    const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    update(t, dt || 1 / 60);
    raf = requestAnimationFrame(frame);
  }
  function running() { return onScreen && !userPaused && !reduce.matches; }
  function sync() {
    if (running() && !raf) { last = null; raf = requestAnimationFrame(frame); }
    if (!running() && raf) { cancelAnimationFrame(raf); raf = 0; }
    if (button) {
      // With reduced motion the level is a still picture, so there is nothing to pause.
      button.hidden = reduce.matches;
      button.setAttribute("aria-pressed", String(userPaused));
      button.textContent = userPaused ? "Play" : "Pause";
    }
  }

  // Draw one frame straight away so the level is never empty.
  update(t, 1);

  if (button) {
    button.addEventListener("click", function () {
      userPaused = !userPaused;
      sync();
    });
  }
  reduce.addEventListener("change", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      sync();
    }).observe(stage);
  }
  sync();
})();
