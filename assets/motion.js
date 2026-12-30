// A stable 3D graph, projected onto a transparent canvas. No runtime libraries.
(() => {
  const root = document.documentElement;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const hero = document.querySelector(".hero");
  const button = hero.querySelector(".motion-toggle");
  const canvas = hero.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.style.background = 'url("assets/network.webp") center / contain';
    return;
  }

  let paused = false;
  let visible = true;
  let frame = 0;
  let elapsed = 0;
  let lastTime = 0;
  let pointerX = 0, pointerY = 0, tiltX = 0, tiltY = 0;

  // Seed the layout so the animated, reduced motion and shared views start alike.
  let seed = 633;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const { sin, cos, PI, sqrt, hypot } = Math;
  function point(radius) {
    const theta = 2 * PI * random();
    const z = radius * (2 * random() - 1);
    const r = sqrt(radius * radius - z * z);
    return { x: r * cos(theta), y: r * sin(theta), z, phase: PI * 2 * random() };
  }
  const distance = (a, b) => hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  const nodes = [];
  const links = [];
  for (let i = 0; i < 195; i++) {
    const node = point(351 * Math.cbrt(random()));
    if (nodes.some(other => distance(node, other) < 71)) continue;
    node.radius = 2.4 + 5.6 * random() ** 3;
    node.neighbors = new Set();
    nodes.push(node);
  }

  // Connect spatial neighbors once. All links follow the same nodes as they move.
  for (const a of nodes) {
    const nearest = nodes.filter(b => b !== a).map(b => ({ b, length: distance(a, b) }));
    nearest.sort((p, q) => p.length - q.length);
    for (const { b } of nearest.slice(0, 7)) {
      if (b.neighbors.has(a)) continue;
      a.neighbors.add(b);
      links.push({ a, b, speed: .07 + random() * .11, phase: random(), strength: .35 + .65 * random() });
    }
  }

  const dust = Array.from({ length: 1250 }, () => ({
    ...point(140 + random() * 390), size: .6 + random() ** 5 * 2.7
  }));
  // Reuse small radial light textures for the bright core and soft bloom of each node.
  function star(hue) {
    const texture = document.createElement("canvas");
    texture.width = texture.height = 144;
    const brush = texture.getContext("2d");
    const light = brush.createRadialGradient(72, 72, 0, 72, 72, 72);
    light.addColorStop(0, "#ffffff");
    light.addColorStop(.055, "#f1feff");
    light.addColorStop(.09, "hsl(" + hue + " 100% 77%)");
    light.addColorStop(.12, "hsl(" + hue + " 100% 62% / .73)");
    light.addColorStop(.19, "hsl(" + hue + " 100% 55% / .37)");
    light.addColorStop(.36, "hsl(" + hue + " 100% 52% / .13)");
    light.addColorStop(.64, "hsl(" + hue + " 100% 45% / .045)");
    light.addColorStop(1, "transparent");
    brush.fillStyle = light;
    brush.fillRect(0, 0, 144, 144);
    return texture;
  }
  const colors = [189, 196, 202, 209, 217, 225, 238, 251];
  const stars = colors.map(star);
  function glow(x, y, radius, hue, alpha) {
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(stars[hue], x - radius, y - radius, radius * 2, radius * 2);
  }

  function resize() {
    const size = Math.min(1500, Math.round(canvas.clientWidth * Math.max(1.5, devicePixelRatio)));
    canvas.width = canvas.height = size;
    ctx.setTransform(size / 1000, 0, 0, size / 1000, size / 2, size / 2);
    ctx.globalCompositeOperation = "lighter";
    const gradient = ctx.createLinearGradient(-340, 0, 340, 0);
    gradient.addColorStop(0, "#34f4ff");
    gradient.addColorStop(.42, "#2aafff");
    gradient.addColorStop(.72, "#387bff");
    gradient.addColorStop(1, "#9360ff");
    ctx.strokeStyle = gradient;
    draw(preference.matches ? 0 : elapsed);
  }

  function draw(time) {
    ctx.clearRect(-500, -500, 1000, 1000);
    const yaw = preference.matches ? 0 : .082 * time + tiltX * .43 + Math.min(1, scrollY / innerHeight) * .34;
    const pitch = preference.matches ? 0 : .19 * sin(.29 * time) + tiltY * .35;
    const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);

    // Rotate the volume around two axes, then project with a perspective camera.
    function project(p, sway) {
      const x = p.x + sway * cos(time * .51 + p.phase);
      const y = p.y + sway * sin(time * .45 + p.phase);
      const z = p.z * cy - x * sy;
      const depth = y * sp + z * cp;
      p.scale = 1150 / (1150 - depth);
      p.u = (x * cy + p.z * sy) * p.scale;
      p.v = (y * cp - z * sp) * p.scale;
      p.light = Math.max(.06, .53 + depth / 760);
      p.hue = Math.max(0, Math.min(7, Math.floor(3.65 + p.u / 90 + p.v / 200)));
    }
    for (const p of dust) {
      project(p, 12);
      const pulse = .58 + .35 * sin(p.phase + time * 1.27);
      glow(p.u, p.v, p.scale * p.size * 4.8, p.hue, p.light * pulse);
    }
    for (const p of nodes) project(p, 10);
    for (const { a, b, speed, phase, strength } of links) {
      const light = (a.light + b.light) / 2;
      const intensity = light * light * strength;
      const travel = (phase + time * speed) % 1;
      ctx.beginPath();
      ctx.moveTo(a.u, a.v);
      ctx.lineTo(b.u, b.v);
      ctx.lineWidth = .6 + light * 1.15;
      ctx.globalAlpha = .042 + intensity * .78;
      ctx.stroke();

      // A short pulse crosses each active connection and fades at the endpoints.
      if (travel < .18) {
        const t = travel / .18;
        const x = a.u + t * (b.u - a.u);
        const y = a.v + t * (b.v - a.v);
        glow(x, y, 5 + 19 * intensity, a.hue, (.24 + intensity) * sin(PI * t));
      }
    }
    for (const p of nodes) {
      const pulse = .86 + .14 * sin(p.phase + time * 2);
      const size = p.radius * p.scale * pulse;
      glow(p.u, p.v, 10 * size, p.hue, .11 + p.light * 1.23);
      if (p.radius > 5.8) glow(p.u, p.v, 23 * size, p.hue, .38 * p.light);
    }
  }

  function animate(now) {
    const delta = now - lastTime;
    if (delta >= 1000 / 40) {
      lastTime = now;
      elapsed += Math.min(delta, 66) * .001;
      tiltX += (pointerX - tiltX) * .065;
      tiltY += (pointerY - tiltY) * .065;
      draw(elapsed);
    }
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    const offscreen = document.hidden || !visible;
    root.classList.toggle("offscreen", offscreen);
    root.classList.toggle("paused", paused);
    button.hidden = preference.matches;
    const label = paused ? "Resume motion" : "Pause motion";
    button.querySelector(".motion-label").textContent = label;
    button.setAttribute("aria-label", label);
    if (preference.matches && canvas.width === canvas.height) draw(0);
    if (!preference.matches && !paused && !offscreen) {
      lastTime = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  hero.addEventListener("pointermove", event => {
    pointerX = 2 * event.clientX / innerWidth - 1;
    pointerY = 2 * event.clientY / innerHeight - 1;
  });
  hero.addEventListener("pointerleave", () => { pointerX = pointerY = 0; });
  button.addEventListener("click", () => {
    paused = !paused;
    updateMotion();
  });
  preference.addEventListener("change", updateMotion);
  document.addEventListener("visibilitychange", updateMotion);
  new ResizeObserver(resize).observe(canvas);
  // The remaining strip of the hero behind the sticky header is out of view.
  let heroObserver;
  new ResizeObserver(([entry]) => {
    heroObserver?.disconnect();
    const offset = Math.ceil(entry.target.getBoundingClientRect().height) + 1;
    heroObserver = new IntersectionObserver(([intersection]) => {
      visible = intersection.isIntersecting;
      updateMotion();
    }, { rootMargin: "-" + offset + "px 0px 0px" });
    heroObserver.observe(hero);
  }).observe(document.querySelector(".site-header"));
  updateMotion();

  // Content never waits for an observer to become readable.
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!paused && !preference.matches && entry.boundingClientRect.top > 0) {
        entry.target.classList.add("revealed");
      }
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll("[data-reveal]").forEach(el => reveal.observe(el));
})();
