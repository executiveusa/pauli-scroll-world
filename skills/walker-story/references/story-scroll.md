# Story scroll: the next chapter loads as you read

Chains scenes into one long story. Use it for episodes, a series of walkers, a case study in chapters. Not for a page where the reader came to find one thing, and not for a single sales page with a footer they need.

## Contract

- Every chapter is a **complete page** with its own URL, title and copy. Sharing, reload, search engines and no-JavaScript all work because of this.
- Inside it: one `[data-chapter]` element holding the scene and, at its end, `<a data-next rel="next" href="...">`. The last chapter has no link.
- `[data-story]` wraps the first chapter. `data-auto="3"` is how many chapters load by themselves before a tap is needed, which keeps the footer reachable.
- Same origin only. Scripts inside a fetched chapter are removed, so behaviour must come from the page's own scripts. Start your own code for new chapters on the `story:chapter` event.
- Use different titles and ids per chapter; an id repeated across chapters is invalid once they share a page.
- Styles come from the first page. A chapter that needs its own stylesheet must use one the first page already loads.

## What `story.js` does

Watches the next link, fetches the page when it is about 1.5 screens away, appends the chapter, rewrites its relative URLs, mounts its walkers, moves the address bar and title as each chapter crosses mid-screen, and announces the load to screen readers. If a fetch fails the link stays and becomes a normal link again. `walker.js` drops frames for chapters far from the screen.

## Why no library

[metafizzy/infinite-scroll](https://github.com/metafizzy/infinite-scroll), [virtua](https://github.com/inokawa/virtua) and [vue-virtual-scroll-list](https://github.com/tangbc/vue-virtual-scroll-list) are all MIT (checked 2026-12-26). None is copied or imported. The first appends pages, which a native `IntersectionObserver` now covers in a few lines; the other two virtualise very long React or Vue lists, which a story of a few chapters does not need. Reach for virtua if a project really has thousands of rows.

## Check

`verify.py` confirms chapters append, the address follows, far frames are released and the no-JavaScript link works. Also try by hand: reload in the middle of the story (you should land on that chapter), and the Back button (it should leave the story, not step through chapters).
