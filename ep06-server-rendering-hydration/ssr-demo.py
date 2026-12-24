"""Server-render a component with React (Node), then hydrate it in real Chromium.
usage: python3 ssr-demo.py Component.jsx [--client-delay ms] [action ...]   actions: click:<button text>  wait:<ms>
1. esbuild bundles a server entry (Node) and a client entry (browser, development build).
2. Node runs renderToString and writes build/<name>.html with the HTML already inside #root.
3. Chromium opens the page. The client script (hydrateRoot) is added after --client-delay ms (default 0).
Prints the page's Console messages and #root's HTML after each step."""
import subprocess, sys, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent; B = HERE / "build"; B.mkdir(exist_ok=True)
args = sys.argv[1:]; comp = args.pop(0); name = pathlib.Path(comp).stem; delay = 0
if args and args[0] == "--client-delay": delay = int(args[1]); args = args[2:]
(B / f"{name}-server.jsx").write_text(f'import {{ renderToString }} from "react-dom/server";\nimport C from "../{comp}";\nprocess.stdout.write(renderToString(<C />));\n')
(B / f"{name}-client.jsx").write_text(f'import {{ hydrateRoot }} from "react-dom/client";\nimport C from "../{comp}";\nhydrateRoot(document.getElementById("root"), <C />);\nconsole.log("hydrated");\n')
eb = ["npx", "esbuild", "--bundle", "--jsx=automatic", "--log-level=warning"]
subprocess.run(eb + [f"build/{name}-server.jsx", "--platform=node", "--format=esm", "--packages=external", f"--outfile=build/{name}-server.mjs"], cwd=HERE, check=True)
subprocess.run(eb + [f"build/{name}-client.jsx", "--format=iife", "--define:process.env.NODE_ENV=\"development\"", f"--outfile=build/{name}-client.js"], cwd=HERE, check=True)
server = subprocess.run(["node", f"build/{name}-server.mjs"], cwd=HERE, capture_output=True, text=True, check=True)
for l in server.stderr.splitlines() + [l for l in server.stdout.split("<", 1)[0].splitlines() if l]: print("server console:", l)
html = "<" + server.stdout.split("<", 1)[1]
print("server html:", html)
(B / f"{name}.html").write_text(f'<!doctype html><html><body><div id="root">{html}</div><script>setTimeout(() => {{ const s = document.createElement("script"); s.src = "{name}-client.js"; document.body.append(s); }}, {delay});</script></body></html>')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    def fmt(m):
        a = [x.json_value() for x in m.args]; t = str(a[0]) if a else m.text
        for x in a[1:]: t = t.replace("%s", str(x), 1) if "%s" in t else t + " " + str(x)
        return t
    pg.on("console", lambda m: print(f"console.{m.type}:", fmt(m).split("\n")[0]) if "React DevTools" not in m.text else None)
    pg.on("pageerror", lambda e: print("console.error: Uncaught", str(e).split("\n")[0]))
    pg.goto((B / f"{name}.html").as_uri()); pg.wait_for_timeout(100)
    print("root:", pg.inner_html("#root"))
    for a in args:
        kind, _, arg = a.partition(":"); print(f"--- {a}")
        if kind == "click": pg.get_by_role("button", name=arg).click()
        if kind == "wait": pg.wait_for_timeout(int(arg))
        pg.wait_for_timeout(200)
        print("root:", pg.inner_html("#root"))
    b.close()
