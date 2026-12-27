/* walker.js: scroll-scrubbed image sequence on a pinned canvas. No dependencies.
 *
 * <section class="walker" data-walker data-frames="f/{n}.webp" data-count="115"
 *          data-frames-tall="m/{n}.webp" data-still="72" data-pad="3" style="--run:300vh">
 *   <div class="walker__pin">
 *     <canvas role="img" aria-label="What the subject is doing"></canvas>
 *     <div class="walker__meter" aria-hidden="true"><i></i></div>
 *   </div>
 * </section>
 *
 * Frames load only when the section is near the screen and are dropped when it is far,
 * so a long story does not keep every chapter in memory. The section publishes
 * --p (0 to 1) for any extra CSS. API: Walker.mount(root) */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const tallQuery = matchMedia('(max-aspect-ratio: 1/1)');
  const mounted = new WeakMap();

  function create(el) {
    const canvas = el.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const pin = el.querySelector('.walker__pin');
    const count = +el.dataset.count;
    const pad = +(el.dataset.pad || 3);
    const still = Math.min(count - 1, +(el.dataset.still || Math.floor(count / 2)));
    // resolve now: a story may change the address bar later
    const abs = (t) => new URL(t.replace('{n}', '__N__'), document.baseURI).href;
    const wide = abs(el.dataset.frames);
    const tall = el.dataset.framesTall ? abs(el.dataset.framesTall) : wide;
    let template,
      frames,
      run = 0,
      near = false,
      target = 0,
      current = 0,
      drawn = -1,
      raf = 0;

    const url = (i) => template.replace('__N__', String(i + 1).padStart(pad, '0'));

    function nearest(i) {
      for (let d = 0; d < count; d++) {
        if (frames[i - d]) return i - d;
        if (frames[i + d]) return i + d;
      }
      return -1;
    }
    function draw(force) {
      const i = frames ? nearest(Math.round(current)) : -1;
      if (i >= 0 && (force || i !== drawn)) {
        const img = frames[i],
          w = canvas.width,
          h = canvas.height;
        const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const dw = img.naturalWidth * s,
          dh = img.naturalHeight * s;
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        drawn = i;
        canvas.dataset.frame = i;
      }
      el.style.setProperty('--p', (current / Math.max(1, count - 1)).toFixed(4));
    }
    function tick() {
      raf = 0;
      const gap = target - current;
      // short ease so wheel steps look smooth, then a hard stop: it freezes when you do
      current = Math.abs(gap) < 0.5 ? target : current + gap * 0.35;
      draw();
      if (current !== target) kick();
    }
    function kick() {
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function scroll() {
      if (reduce.matches) return;
      const length = el.offsetHeight - pin.offsetHeight;
      const p = length > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / length)) : 0;
      target = p * (count - 1);
      kick();
    }
    function size() {
      const r = canvas.getBoundingClientRect();
      if (!r.width) return;
      const k = Math.min(devicePixelRatio || 1, 2, 1920 / r.width);
      canvas.width = Math.round(r.width * k);
      canvas.height = Math.round(r.height * k);
      draw(true);
      scroll();
    }
    function get(i, token) {
      return new Promise((done) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (token === run) {
            frames[i] = img;
            if (Math.abs(i - current) < 6) draw(true);
          }
          done();
        };
        img.onerror = done;
        img.src = url(i);
      });
    }
    async function load() {
      const token = ++run;
      template = tallQuery.matches ? tall : wide;
      frames = new Array(count);
      drawn = -1;
      delete canvas.dataset.ready;
      if (reduce.matches) {
        current = target = still;
        await get(still, token);
      } else {
        scroll();
        current = target;
        const first = Math.round(current);
        await get(first, token);
        // coarse to fine, so scrubbing works before every frame has arrived
        const order = [],
          seen = new Set([first]);
        for (const step of [12, 6, 3, 1])
          for (let i = 0; i < count; i += step)
            if (!seen.has(i)) {
              seen.add(i);
              order.push(i);
            }
        let next = 0;
        await Promise.all(
          Array.from({ length: 6 }, async () => {
            while (next < order.length && token === run) await get(order[next++], token);
          }),
        );
      }
      if (token !== run) return;
      draw(true);
      canvas.dataset.ready = '1';
    }
    function release() {
      run++;
      frames = null;
      canvas.width = canvas.height = 0;
      delete canvas.dataset.ready;
    }

    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === near) return;
        near = entry.isIntersecting;
        if (near) {
          load();
          size();
        } else release();
      },
      // pixels: a percent margin would follow the width, not the height
      { rootMargin: `${Math.round(innerHeight * 1.5)}px 0px` },
    );
    const resized = new ResizeObserver(() => {
      if (near) size();
    });
    const changed = () => {
      if (near) {
        load();
        size();
      }
    };

    watcher.observe(el);
    resized.observe(canvas);
    addEventListener('scroll', scroll, { passive: true });
    tallQuery.addEventListener('change', changed);
    reduce.addEventListener('change', changed);

    return {
      destroy() {
        watcher.disconnect();
        resized.disconnect();
        removeEventListener('scroll', scroll);
        tallQuery.removeEventListener('change', changed);
        reduce.removeEventListener('change', changed);
        release();
        mounted.delete(el);
      },
    };
  }

  window.Walker = {
    mount(root = document) {
      const found = [...root.querySelectorAll('[data-walker]')];
      if (root.matches && root.matches('[data-walker]')) found.push(root);
      return found.map((el) => mounted.get(el) || mounted.set(el, create(el)).get(el));
    },
  };
  window.Walker.mount();
})();
