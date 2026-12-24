# React Internals #6: Server Rendering and Hydration

React Internals · Episode 6 · Level 3

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react-internals/episode/6

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Browser demos use `run-demo.py` (Python 3 + Playwright: `pip install playwright && python -m playwright install chromium`).

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
npx esbuild render-to-string.jsx --bundle --platform=node --format=esm --packages=external --jsx=automatic --log-level=warning --outfile=build/render-to-string.mjs
node build/render-to-string.mjs
python3 ssr-demo.py Counter.jsx --client-delay 1000 "click:Served" "wait:1200" "click:Served"
python3 ssr-demo.py Clock.jsx --client-delay 300 "wait:600"
python3 ssr-demo.py ClockFixed.jsx --client-delay 300 "wait:600"
npx esbuild stream.jsx --bundle --platform=node --format=esm --packages=external --jsx=automatic --log-level=warning --outfile=build/stream.mjs
node build/stream.mjs
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node build/render-to-string.mjs
render Counter, served = 0
<main><h1>Seeker Cafe</h1><button>Served: <!-- -->0</button></main>
```


## Your turn

Open challenge.jsx. Greeting renders "server" or "browser" using typeof window. Predict the server HTML and what hydration does. Then fix it so the page says Hello from the browser after hydration, with no error.

Hints:
- Which text does each side render first?; Start with the same value on both sides; python3 ssr-demo.py challenge.jsx --client-delay 300 "wait:600"

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
