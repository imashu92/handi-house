// The home page's day: scroll plays each dish's film, moves the clock, and drops the order into the pot.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t), out = t => 1 - (1 - t) ** 3;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = matchMedia('(max-width:760px)').matches;
  const still = calm || navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '');
  const set = phone ? 'm' : 'd', root = document.documentElement;

  // ---- one film: numbered transparent frames, fetched once, decoded only around the frame in view
  class Film {
    constructor(canvas) {
      this.canvas = canvas; this.g = canvas.getContext('2d'); this.name = canvas.dataset.film; this.n = +canvas.dataset[set];
      this.blobs = []; this.maps = new Map(); this.busy = new Set(); this.want = 0; this.shown = -1; this.got = 0; this.tries = []; this.workers = 0; this.reach = phone ? 16 : 14;
    }
    still() {
      if (this.failed) return; this.failed = true;
      const i = new Image(); i.loading = 'lazy'; i.src = `images/film/${this.name}/still.webp`; i.alt = ''; i.className = this.canvas.className; i.style.cssText = this.canvas.style.cssText;
      i.width = this.canvas.width; i.height = this.canvas.height; this.canvas.replaceWith(i); this.canvas = i;
    }
    // near = false pauses it, so jumping past a dish doesn't download it
    load(near) {
      this.go = near; if (!near || this.failed) return;
      if (!this.order) { // a rough version of the whole move first, then the in-between frames
        this.order = [0, this.n - 1];
        for (const gap of [8, 4, 2, 1]) for (let i = 0; i < this.n; i += gap) if (!this.order.includes(i)) this.order.push(i);
      }
      while (this.workers < 6 && this.workers < this.order.length) { this.workers++; this.work().then(() => { this.workers--; }); }
    }
    async work() {
      while (this.go && !this.failed && this.order.length) {
        const i = this.order.shift(), tries = this.tries[i] = (this.tries[i] || 0) + 1;
        try {
          this.blobs[i] = await this.fetch(set, i); this.got++; this.decode(i);
        } catch { // a dropped connection: try that frame again shortly, and settle for the photo if the first one never comes
          if (tries < 4) { this.order.push(i); await new Promise(f => setTimeout(f, 400 * tries)); } else if (!i) this.still();
        }
      }
    }
    async fetch(size, i) {
      const r = await fetch(`images/film/${this.name}/${size}/${String(i).padStart(2, '0')}.avif`);
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    }
    // phones play small frames; once the scroll rests, the same moment is redrawn from the large set
    async sharpen() {
      const at = this.want; if (!phone || still || this.failed || !this.awake || this.sharp === at || devicePixelRatio < 1.5) return;
      try {
        const b = await createImageBitmap(await this.fetch('d', Math.round(at * (+this.canvas.dataset.d - 1) / (this.n - 1))));
        if (this.awake && this.want === at) { this.paint(b); this.sharp = this.shown = at; }
        b.close();
      } catch {} // the small frame is already on screen
    }
    near(i) { return this.awake && Math.abs(i - this.want) <= this.reach; }
    decode(i) {
      if (!this.blobs[i] || this.maps.has(i) || this.busy.has(i) || this.busy.size > 5 || !this.near(i)) return;
      this.busy.add(i);
      createImageBitmap(this.blobs[i]).then(b => {
        this.busy.delete(i);
        if (this.near(i)) { this.maps.set(i, b); this.draw(); } else b.close();
        this.fill();
      }, () => { this.busy.delete(i); if (!this.maps.size) this.still(); }); // this browser can't read AVIF
    }
    fill() { for (let d = 0; d <= this.reach; d++) { this.decode(this.want + d); this.decode(this.want - d); } }
    show(t) {
      this.want = Math.round(clamp(t) * (this.n - 1));
      if (this.failed) return;
      if (!this.awake) this.awake = true;
      if (this.want !== this.last) { this.last = this.want; for (const [i, b] of this.maps) if (!this.near(i)) { b.close(); this.maps.delete(i); } this.fill(); }
      this.draw();
    }
    sleep() { if (!this.awake) return; this.awake = false; this.last = this.shown = this.sharp = -1; for (const b of this.maps.values()) b.close(); this.maps.clear(); }
    draw() {
      let best = -1; for (const i of this.maps.keys()) if (best < 0 || Math.abs(i - this.want) < Math.abs(best - this.want)) best = i;
      if (best < 0 || best === this.shown || this.sharp === this.want) return;
      this.shown = best; this.sharp = -1; this.paint(this.maps.get(best));
    }
    paint(b) {
      const c = this.canvas;
      if (c.width !== b.width) { c.width = b.width; c.height = b.height; }
      this.g.clearRect(0, 0, c.width, c.height); this.g.drawImage(b, 0, 0);
      if (this.pour) this.pour(b);
    }
  }

  const chapters = $$('.ch').map(el => {
    const c = $('canvas[data-film]', el), film = c && new Film(c);
    return {el, film, dish: $('.dish', el), sun: $('.sun', el), word: $('.word', el), block: $('.copy', el), at: +el.dataset.at, tags: $$('.tag', el)};
  });
  const open = chapters[0], order = chapters[chapters.length - 1], menu = $('#menu');
  if (still) chapters.forEach(c => c.film?.still());

  // the chai is poured from above the screen, so carry the stream on up past the top of the film
  const chai = chapters[1], spout = $('#spout');
  if (chai.film && spout) chai.film.pour = b => { const g = spout.getContext('2d'); if (spout.width !== b.width) spout.width = b.width; g.clearRect(0, 0, spout.width, 4); g.drawImage(b, 0, 2, b.width, 4, 0, 0, b.width, 4); };

  // ---- the order: dishes from the cart fall into the pot
  const fall = $('#fall'), lid = $('#potlid');
  const spots = [[34, 13], [65, 12], [50, 9], [42, 22], [60, 23], [27, 21], [73, 21], [50, 28]];
  let pieces = [], pop = -1e9;
  function stock() {
    const want = window.handi.items().flatMap(m => Array.from({length: Math.min(m.q, 3)}, (_, i) => `${m.id}.${i}`)).slice(0, spots.length);
    pieces = pieces.filter(p => want.includes(p.key) || p.img.remove());
    for (const key of want) if (!pieces.some(p => p.key === key)) {
      const img = new Image(); img.src = `images/menu/${key.split('.')[0]}.webp`; img.alt = ''; fall.append(img);
      const spot = spots.findIndex((_, i) => !pieces.some(p => p.spot === i));
      Object.assign(img.style, {left: spots[spot][0] + '%', top: spots[spot][1] + '%', zIndex: spots[spot][1]});
      pieces.push({key, img, spot, born: performance.now()}); pop = performance.now();
    }
    wake();
  }

  // ---- layout, measured only when it can change
  let vh = 1, vw = 1, menuTop = 0;
  function measure() {
    vh = innerHeight; vw = innerWidth;
    for (const c of chapters) { c.top = c.el.offsetTop; c.h = c.el.offsetHeight; }
    menuTop = menu.offsetTop;
    $$('.ch:not(#open) .word').forEach(w => { // size each Hindi word to the screen
      w.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(w);
      const k = vw * (!phone && w.textContent.includes(' ') ? .76 : .9) / r.getBoundingClientRect().width * 100;
      w.style.fontSize = Math.min(k, vh * (phone ? .3 : .4)) + 'px';
    });
    wake();
  }

  const clock = $('#clock span'), hours = $('#hours'), links = $$('#hours a'), near = $$('#near img');
  const tell = m => { m = Math.round(m / 5) * 5; return `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`; };
  let y = scrollY, last = 0, running = false, mx = 0, my = 0, tx = 0, ty = 0, lit, t0 = 0, burst = 0, rest;

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    const k = calm ? 1 : 1 - Math.exp(-dt * 11); let busy = false;
    y = Math.abs(scrollY - y) < .4 ? scrollY : (busy = true, mix(y, scrollY, k));
    if (Math.abs(tx - mx) + Math.abs(ty - my) > .002) { busy = true; mx = mix(mx, tx, k * .5); my = mix(my, ty, k * .5); }

    for (const c of chapters) {
      const from = (y - c.top) / vh, len = c.h / vh; // screens scrolled since this section's top met the top of the screen
      const p = (y - c.top) / Math.max(1, c.h - vh);
      if (c.film && !still) { // fetch a dish once you have been near it for a moment
        const close = from > -1.8 && from < len + .6;
        if (!close) { c.since = 0; c.film.load(false); } else if (c === open || now - (c.since = c.since || now) > 220) c.film.load(true); else busy = true;
      }
      if (from < -1.05 || from > len + .05) { if (c.film && (from < -1.6 || from > len + .6)) c.film.sleep?.(); continue; }
      const enter = clamp(1 + from), leave = clamp(from - (len - 1));
      if (c === open) {
        // the lid comes off by itself once the film is here; a scroll carries the burst on towards you
        if (!still) {
          if (!t0 && (c.film.got >= c.film.n * .9 || from > .1)) t0 = now + 250;
          burst = t0 ? clamp((now - t0) / 2100) : 0; if (burst < 1) busy = true;
          c.film.show(burst);
        }
        const s = ease(clamp(p * 1.1));
        c.dish.style.transform = `translate(calc(-50% + ${mx * -10}px),${(s * 9).toFixed(2)}vh) rotateY(${mx * 4}deg) scale(${(1 + s * .34).toFixed(3)})`;
        const [a, b] = c.word.children; if (!phone) { a.style.transform = `translateX(${-s * 11}vw)`; b.style.transform = `translateX(${s * 11}vw)`; }
        c.sun.style.transform = `scale(${1 + s * .3})`;
        c.block.style.opacity = 1 - clamp(leave * 2.2);
        continue;
      }
      c.block.style.opacity = 1 - clamp(leave * 2.2);
      c.sun.style.transform = `translateY(${mix(16, -8, clamp((from + 1) / (len + 1))).toFixed(2)}vh)`;
      if (c.word) c.word.style.transform = `translateY(${((1 - enter) * 14 - clamp(p) * 3).toFixed(2)}vh)`;
      if (c === order) { pot(c, p, enter, now) && (busy = true); continue; }
      const t = seg(p, -.1, .8); if (!still) c.film.show(t);
      c.dish.style.transform = `translate(calc(-50% + ${(mx * -14).toFixed(1)}px),${((1 - ease(enter)) * 12 + my * -1).toFixed(2)}vh) rotateX(${(my * -3).toFixed(2)}deg) rotateY(${(mx * 5).toFixed(2)}deg) scale(${mix(.9, 1.04, ease(clamp((from + 1) / (len + .2)))).toFixed(3)})`;
      for (const b of c.tags) b.classList.toggle('on', still || t > +b.dataset.t);
    }

    // blurred spices drift past, closer to you than everything else
    if (!calm) near.forEach((n, i) => { const span = vh + 520, v = [1.25, 1.55, 1.4, 1.8][i]; n.style.transform = `translate3d(${mx * -40}px,${((((i * .31 + .72) * span - y * v) % span + span) % span - 300).toFixed(1)}px,0) rotate(${(y * (i % 2 ? .05 : -.04) + i * 70).toFixed(1)}deg)`; });

    // header: the time of day, and an ink that reads on whatever is behind it
    const day = chapters.filter(c => c.at); let i = 0; day.forEach((c, k) => { if (y >= c.top - vh * .5) i = k; });
    const a = day[i], b = day[i + 1], inMenu = y >= menuTop - 40 && y < order.top - 40;
    const time = tell(b ? mix(a.at, b.at, clamp((y - a.top + vh * .5) / (b.top - a.top))) : a.at); if (clock.textContent !== time) clock.textContent = time;
    const over = inMenu ? menu : y >= order.top - 40 ? order.el : chapters.filter(c => c !== order && y >= c.top - 40).pop()?.el || open.el;
    if (over !== lit) {
      lit = over; root.style.setProperty('--hink', over.dataset.ink); root.style.setProperty('--hbg', getComputedStyle(over).getPropertyValue('--bg'));
      root.classList.toggle('inmenu', over === menu); root.classList.toggle('opening', over === open.el); root.classList.toggle('ordering', over === order.el);
      const inDay = over !== menu && over !== order.el && over !== open.el; hours.classList.toggle('on', inDay); hours.inert = !inDay;
      links.forEach(l => l.toggleAttribute('aria-current', l.hash === '#' + over.id));
    }
    running = busy; if (busy) requestAnimationFrame(tick); else { clearTimeout(rest); rest = setTimeout(() => chapters.forEach(c => { if (c.film && y > c.top - vh * .7 && y < c.top + c.h - vh * .3) c.film.sharpen(); }), 140); }
  }
  function tick(now) { // if this browser can't run the day, it still gets every dish as a photo
    try { frame(now); } catch (e) { console.error(e); chapters.forEach(c => c.film?.still()); }
  }

  function pot(c, p, enter, now) {
    const shut = pieces.length && !calm ? ease(seg(p, .7, .93)) * seg(now - pop, 900, 1400) : 0;
    let moving = pieces.length && now - pop < 1500;
    pieces.forEach((q, i) => {
      const t = calm ? 1 : Math.min(seg(p, -.08 + i * .05, .16 + i * .05), seg(now - q.born, 0, 620));
      const f = t * t, land = t >= 1 ? 0 : 1; // falls like a weight, no easing out
      q.img.style.transform = `translate(-50%,-50%) translateY(${(-(1 - f) * vh * .95 + shut * 34).toFixed(1)}px) rotate(${(land * (1 - t) * (i % 2 ? 70 : -60) + (i % 2 ? 7 : -8)).toFixed(1)}deg) scale(${(1 - shut * .22).toFixed(3)})`;
      q.img.style.opacity = shut > .92 ? 0 : 1;
    });
    const e = out(shut);
    lid.style.transform = `translate(${mix(-2, -50, e).toFixed(1)}%,${mix(-72, 0, e).toFixed(1)}%) rotate(${mix(19, 0, e).toFixed(1)}deg)`;
    c.dish.style.transform = `translate(-50%,${((1 - ease(enter)) * 12).toFixed(2)}vh) rotateY(${(mx * 4).toFixed(2)}deg)`;
    return moving;
  }

  function wake() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } }
  addEventListener('scroll', wake, {passive: true});
  addEventListener('handi', stock);
  let w = innerWidth; // phones resize when the address bar hides; only a real change is worth a new layout
  addEventListener('resize', () => { if (phone && innerWidth === w) return wake(); w = innerWidth; measure(); });
  if (matchMedia('(hover:hover)').matches && !calm) addEventListener('pointermove', e => { tx = e.clientX / vw * 2 - 1; ty = e.clientY / vh * 2 - 1; wake(); }, {passive: true});

  // links to an hour land where the dish is already in action, not on its first frame
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'), c = a && chapters.find(c => '#' + c.el.id === a.hash);
    if (!c || c === open) return;
    e.preventDefault(); scrollTo({top: c.top + (c.h - vh) * (c === order ? .4 : .3), behavior: calm ? 'auto' : 'smooth'});
  });

  measure(); stock();
  document.fonts?.ready.then(measure);
  addEventListener('load', () => { measure(); if (location.hash === '#order') scrollTo({top: order.top + (order.h - vh) * .4, behavior: 'instant'}); });
}
