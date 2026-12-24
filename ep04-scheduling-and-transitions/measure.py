"""Bundle slow-list.jsx (React production build), then in real Chromium type "chai" one key at a time
and print, for each key, the milliseconds until the browser could paint the next frame."""
import subprocess, pathlib, sys
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
subprocess.run(["npx", "esbuild", "slow-list.jsx", "--bundle", "--format=iife", "--jsx=automatic", "--log-level=warning",
                "--define:process.env.NODE_ENV=\"production\"", "--outfile=build/slow-list.js"], cwd=HERE, check=True)
page = HERE / "build" / "slow-list.html"
page.write_text('<!doctype html><html><body><div id="root"></div><script src="slow-list.js"></script></body></html>')
with sync_playwright() as p:
    b = p.chromium.launch()
    for mode in sys.argv[1:] or ("blocking", "deferred"):
        pg = b.new_page(); pg.goto(page.as_uri() + "#" + mode); pg.wait_for_timeout(1500)
        print(f"{mode}: ms per key {pg.evaluate('measure(\"chai\")')}")
        pg.close()
    b.close()
