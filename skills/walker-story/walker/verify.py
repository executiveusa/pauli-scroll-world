#!/usr/bin/env python3
"""Check a walker story in a real browser: desktop, phone, reduced motion, no JavaScript.

  python3 verify.py http://localhost:8000/index.html
Needs playwright. Set CHROME=/path/to/chrome to use a system browser.
"""
import os, sys
from playwright.sync_api import sync_playwright

url = sys.argv[1]
fails = []


def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok:
        fails.append(what)


FRAME = "() => +document.querySelector('[data-walker] canvas').dataset.frame"
CHAPTERS = "() => document.querySelectorAll('[data-chapter]').length"

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
    for name, opts in (("desktop", {"viewport": {"width": 1440, "height": 900}}),
                       ("phone", {"viewport": {"width": 390, "height": 844}, "is_mobile": True, "has_touch": True}),
                       ("reduced", {"viewport": {"width": 1440, "height": 900}, "reduced_motion": "reduce"})):
        page = browser.new_context(**opts).new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: m.type == "error" and errors.append(m.text))
        page.goto(url)
        page.wait_for_selector("[data-walker] canvas[data-ready]", timeout=30000)
        start = page.evaluate(FRAME)
        height = page.evaluate("() => document.querySelector('[data-walker]').offsetHeight - innerHeight")
        page.evaluate(f"scrollTo(0, {max(0, height) // 2})")
        page.wait_for_timeout(800)
        moved = page.evaluate(FRAME)
        check(moved == start if name == "reduced" else moved > start, f"{name}: frame {start} -> {moved}")
        check(page.evaluate("() => document.documentElement.scrollWidth <= innerWidth"), f"{name}: no sideways scroll")
        first_url = page.url
        for _ in range(60):
            page.mouse.wheel(0, 700) if name == "desktop" else page.evaluate("scrollBy(0, innerHeight)")
            page.wait_for_timeout(150)
        total = page.evaluate(CHAPTERS)
        has_next = page.evaluate("() => !!document.querySelector('a[data-next]')")
        check(total > 1, f"{name}: {total} chapters after scrolling")
        if total > 1:
            check(page.url != first_url, f"{name}: address follows the chapter ({page.url})")
        check(page.evaluate("() => document.querySelector('[data-walker] canvas').width") == 0 or total < 3,
              f"{name}: far chapters release their frames")
        if has_next:
            print(f"     {name}: a next link remains (auto-load limit or plain link)")
        check(not errors, f"{name}: no console errors {errors[:3]}")
    page = browser.new_context(java_script_enabled=False).new_page()
    page.goto(url)
    check(page.locator("a[data-next]").count() == 1, "no JavaScript: the next chapter is a normal link")
    browser.close()

sys.exit(1 if fails else 0)
