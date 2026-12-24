"""Bundle a demo with esbuild (React development build) and run it in real Chromium (Playwright).
usage: python3 run-demo.py demo.jsx [action ...]   actions: click:<button text>  type:<placeholder>=<text>  wait:<ms>
       now-type:<placeholder>=<text>  (same as type, but the snapshot is taken at once, without the usual 300 ms wait)
Prints the page's Console messages, then #root's HTML after each step."""
import json, subprocess, sys, pathlib, re
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
demo = sys.argv[1]; out = HERE / "build" / (pathlib.Path(demo).stem + ".js"); out.parent.mkdir(exist_ok=True)
subprocess.run(["npx", "esbuild", demo, "--bundle", "--format=iife", "--jsx=automatic", "--log-level=warning",
                "--define:process.env.NODE_ENV=\"development\"", f"--outfile={out}"], cwd=HERE, check=True)
page = out.with_suffix(".html")
page.write_text(f'<!doctype html><html><body><div id="root"></div><script src="{out.name}"></script></body></html>')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); log = []
    def fmt(m):
        args = [a.json_value() for a in m.args]; t = str(args[0]) if args else m.text
        for a in args[1:]: t = t.replace("%s", str(a), 1) if "%s" in t else t + " " + str(a)
        return t
    pg.on("console", lambda m: (log.append(fmt(m)), print("console:", fmt(m))) if "React DevTools" not in m.text else None)
    pg.on("pageerror", lambda e: print("error:", str(e).split("\n")[0]))
    pg.goto(page.as_uri()); pg.wait_for_timeout(300)
    print("root:", pg.inner_html("#root"))
    for a in sys.argv[2:]:
        kind, _, arg = a.partition(":")
        print(f"--- {a}")
        if kind == "click": pg.get_by_role("button", name=arg, exact=True).click()
        if kind in ("type", "now-type"): ph, _, text = arg.partition("="); pg.get_by_placeholder(ph).first.click(); pg.keyboard.type(text, delay=20)
        if kind == "wait": pg.wait_for_timeout(int(arg))
        if kind != "now-type": pg.wait_for_timeout(300)
        vals = pg.evaluate("[...document.querySelectorAll('#root input')].map(i => i.value)")
        print("root:", pg.inner_html("#root") + (f"   [input values: {vals}]" if vals else ""))
    b.close()
