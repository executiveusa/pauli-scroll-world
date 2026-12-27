/* story.js: infinite-scroll story. The next chapter loads as the reader nears the end.
 * No dependencies. Each chapter is a complete page that works on its own:
 *
 * <main data-story data-auto="3">
 *   <article data-chapter data-title="One">
 *     ...
 *     <a data-next rel="next" href="two.html">Next: Two</a>
 *   </article>
 * </main>
 *
 * Without JavaScript the link is a normal link. data-auto caps how many chapters load
 * by themselves before the reader has to tap, so the footer stays reachable.
 * Fires "story:chapter" on the container with {chapter, url} after each append. */
(() => {
  const story = document.querySelector('[data-story]');
  if (!story || !('IntersectionObserver' in window)) return;
  const limit = +(story.dataset.auto || 3);
  const seen = new Set([location.href.split('#')[0]]);
  let auto = 0,
    busy = false;

  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.style.cssText =
    'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';
  story.after(status);

  // the address bar and title follow whichever chapter crosses the middle of the screen.
  // Percent rootMargins resolve against the width, so use pixels from the height.
  let reading, ahead;
  const pending = new Set(); // next links still waiting to auto-load
  function observe() {
    reading?.disconnect();
    ahead?.disconnect();
    const half = Math.floor((innerHeight - 1) / 2);
    reading = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        history.replaceState(history.state, '', target.dataset.url);
        document.title = target.dataset.title || document.title;
      }
    }, { rootMargin: `-${half}px 0px -${half}px 0px` });
    ahead = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting || busy || auto >= limit) continue;
        auto++;
        load(e.target);
      }
    }, { rootMargin: `0px 0px ${Math.round(innerHeight * 1.5)}px 0px` });
    for (const chapter of story.querySelectorAll('[data-chapter]')) reading.observe(chapter);
    for (const link of pending) if (link.isConnected) ahead.observe(link);
  }

  function absolutize(chapter, base) {
    const fix = (v) =>
      v.startsWith('#')
        ? v
        : new URL(v.replaceAll('{n}', '__N__'), base).href.replaceAll('__N__', '{n}');
    for (const name of ['href', 'src', 'poster', 'data-frames', 'data-frames-tall'])
      for (const el of chapter.querySelectorAll(`[${name}]`))
        el.setAttribute(name, fix(el.getAttribute(name)));
    for (const el of chapter.querySelectorAll('[srcset]'))
      el.setAttribute(
        'srcset',
        el
          .getAttribute('srcset')
          .split(',')
          .map((part) => {
            const [u, ...rest] = part.trim().split(/\s+/);
            return [fix(u), ...rest].join(' ');
          })
          .join(', '),
      );
  }

  function register(chapter, url) {
    chapter.dataset.url = url;
    reading.observe(chapter);
    const link = chapter.querySelector('a[data-next]');
    if (!link) return;
    const target = new URL(link.href, url);
    if (target.origin !== location.origin || seen.has(target.href)) return; // leave it a plain link
    pending.add(link);
    ahead.observe(link);
    link.addEventListener('click', onClick);
  }

  function onClick(e) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    auto = 0;
    load(e.currentTarget);
  }

  async function load(link) {
    if (busy) return;
    busy = true;
    const url = link.href;
    link.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch(url, { credentials: 'same-origin' });
      if (!res.ok || new URL(res.url).origin !== location.origin) throw new Error(res.status);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const found = doc.querySelector('[data-chapter]');
      if (!found) throw new Error('no chapter');
      found.querySelectorAll('script').forEach((s) => s.remove());
      const chapter = document.importNode(found, true);
      absolutize(chapter, res.url);
      chapter.dataset.title ||= doc.title;
      history.scrollRestoration = 'manual'; // a reload should open this chapter at its top
      seen.add(url.split('#')[0]);
      pending.delete(link);
      ahead.unobserve(link);
      link.remove();
      story.append(chapter);
      busy = false;
      window.Walker?.mount(chapter);
      register(chapter, url);
      status.textContent = `Loaded ${chapter.dataset.title}`;
      story.dispatchEvent(new CustomEvent('story:chapter', { detail: { chapter, url } }));
    } catch {
      // hand the link back to the browser: the next tap opens the chapter as a page
      busy = false;
      pending.delete(link);
      ahead.unobserve(link);
      link.removeEventListener('click', onClick);
      link.removeAttribute('aria-busy');
      link.dataset.error = '1';
    }
  }

  const first = story.querySelector('[data-chapter]');
  observe();
  addEventListener('resize', observe);
  if (first) {
    // pin relative URLs now: the address bar moves to other chapters later
    absolutize(first, location.href);
    register(first, location.href);
  }
})();
