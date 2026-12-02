// Background: a crowd of cartoon shadow people walking past, plus one waving figure in the middle.
(() => {
  const c = document.getElementById('bg'), x = c.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // each person is drawn solid onto a hidden sprite, then stamped with transparency (so limbs never look darker where they overlap)
  const spr = document.createElement('canvas'); spr.width = 520; spr.height = 720;
  const s = spr.getContext('2d');
  let w, h, crowd = [], last = 0;

  // type: 0 plain, 1 cap, 2 hair bun, 3 backpack, 4 dress
  function figure(col, ph, type, dir, wave, t) {
    const H = 600, px = 260, fy = 660;
    const sw = Math.sin(ph) * H * .15, bob = Math.abs(Math.cos(ph)) * H * .02;
    const hip = fy - H * .42 - bob, sh = fy - H * .72 - bob;
    s.clearRect(0, 0, 520, 720);
    s.fillStyle = s.strokeStyle = col; s.lineCap = s.lineJoin = 'round';
    // legs
    s.lineWidth = H * .115; s.beginPath();
    s.moveTo(px - H * .05, hip); s.lineTo(px - H * .05 + sw, fy - H * .03);
    s.moveTo(px + H * .05, hip); s.lineTo(px + H * .05 - sw, fy - H * .03); s.stroke();
    // shoes
    [[-1, sw], [1, -sw]].forEach(([o, d]) => { s.beginPath(); s.ellipse(px + o * H * .05 + d + dir * H * .04, fy - H * .02, H * .095, H * .04, 0, 0, 7); s.fill(); });
    // backpack
    if (type === 3) { s.beginPath(); s.roundRect(px - dir * H * .2 - H * .07, sh + H * .02, H * .14, H * .2, H * .05); s.fill(); }
    // body
    s.beginPath();
    if (type === 4) { s.moveTo(px - H * .1, sh); s.lineTo(px + H * .1, sh); s.lineTo(px + H * .19, hip + H * .1); s.lineTo(px - H * .19, hip + H * .1); s.closePath(); }
    else s.roundRect(px - H * .14, sh - H * .02, H * .28, hip - sh + H * .06, H * .08);
    s.fill();
    // arms
    s.lineWidth = H * .085; s.beginPath();
    s.moveTo(px - H * .13, sh + H * .03); s.lineTo(px - H * .15 - sw * .7, hip + H * .04);
    s.moveTo(px + H * .13, sh + H * .03);
    if (wave) s.lineTo(px + H * .27, sh - H * .14 + Math.sin(t * 6) * H * .05);
    else s.lineTo(px + H * .15 + sw * .7, hip + H * .04);
    s.stroke();
    // head + accessories
    const hy = sh - H * .13;
    s.beginPath(); s.arc(px, hy, H * .105, 0, 7); s.fill();
    if (type === 1) {
      s.beginPath(); s.arc(px, hy - H * .02, H * .115, Math.PI, 0); s.fill();
      s.beginPath(); s.roundRect(px + (dir > 0 ? 0 : -H * .17), hy - H * .035, H * .17, H * .045, H * .02); s.fill();
    }
    if (type === 2) { s.beginPath(); s.arc(px - dir * H * .03, hy - H * .125, H * .05, 0, 7); s.fill(); }
  }

  function stamp(px, fy, H, alpha) {
    const k = H / 600;
    x.globalAlpha = alpha;
    x.drawImage(spr, px - 260 * k, fy - 660 * k, 520 * k, 720 * k);
  }

  function size() {
    const d = devicePixelRatio || 1;
    w = innerWidth; h = innerHeight;
    c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    crowd = Array.from({ length: Math.round(Math.min(24, w / 50)) }, () => {
      const k = Math.random(); // 0 = far away, 1 = close up
      return { x: Math.random() * w, fy: h * (.5 + .45 * k), H: h * (.17 + .2 * k),
               v: (Math.random() < .5 ? -1 : 1) * (20 + 50 * k), ph: Math.random() * 6,
               k, type: Math.floor(Math.random() * 5) };
    }).sort((a, b) => a.fy - b.fy); // far ones first, close ones on top
  }

  function frame(ts) {
    const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    const cs = getComputedStyle(document.documentElement);
    const ink = cs.getPropertyValue('--ink').trim() || '#000';
    const acc = cs.getPropertyValue('--accent').trim() || '#3d5afe';
    const fade = Math.max(.35, 1 - scrollY / (h * 1.3));
    x.clearRect(0, 0, w, h);

    // soft glow behind the main figure (drawn first, so the crowd walks over it)
    const H = h * .5, fy = h * .82, cx = w / 2;
    const g = x.createRadialGradient(cx, fy - H * .5, 0, cx, fy - H * .5, H);
    g.addColorStop(0, acc); g.addColorStop(1, 'transparent');
    x.globalAlpha = .14 * fade; x.fillStyle = g; x.fillRect(0, 0, w, h);

    crowd.forEach(p => {
      if (!reduce) { p.x += p.v * dt; p.ph += Math.abs(p.v) * dt * .06; }
      if (p.x > w + 80) p.x = -80; if (p.x < -80) p.x = w + 80;
      const a = (.1 + .12 * p.k) * fade;
      x.globalAlpha = a * .7; x.fillStyle = ink; // ground shadow
      x.beginPath(); x.ellipse(p.x, p.fy + 3, p.H * .2, p.H * .025, 0, 0, 7); x.fill();
      figure(ink, p.ph, p.type, Math.sign(p.v), false, 0);
      stamp(p.x, p.fy, p.H, a);
    });

    // main figure: standing still, facing the screen, always in front of the crowd
    const by = fy + Math.sin(ts / 700) * 2; // tiny breathing movement
    figure(acc, 0, 0, 0, false, 0);
    // cut the main figure's shape out of the crowd so no shadow shows through it
    x.save(); x.globalCompositeOperation = 'destination-out'; stamp(cx, by, H, 1); x.restore();
    x.globalAlpha = .2 * fade; x.fillStyle = acc; // ground shadow
    x.beginPath(); x.ellipse(cx, fy + 4, H * .2, H * .03, 0, 0, 7); x.fill();
    stamp(cx, by, H, .5 * fade);

    if (!reduce) requestAnimationFrame(frame);
  }

  size();
  addEventListener('resize', size);
  requestAnimationFrame(frame);
  if (reduce) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
})();