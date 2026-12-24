# React Internals #5: Suspense and Lazy Loading

React Internals · Episode 5 · Level 3

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react-internals/episode/5

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Browser demos use `run-demo.py` (Python 3 + Playwright: `pip install playwright && python -m playwright install chromium`).

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
python3 run-demo.py suspense-basic.jsx "wait:1000"
node mini-suspense.js
python3 run-demo.py nested.jsx "wait:700" "wait:1000"
python3 run-demo.py uncached.jsx "wait:3000"
python3 run-demo.py lazy.jsx "click:Show reviews" "wait:1000"
python3 run-demo.py tabs.jsx "wait:1000" "click:Orders" "wait:1000" "click:Reviews" "wait:1000"
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node mini-suspense.js
render -> Loading menu...
retry  -> Menu: Chai, Mandazi
```


## Your turn

Open challenge.jsx. Price takes 600 ms and Stock takes 1,500 ms, inside ONE Suspense boundary. Predict what #root shows at about 300 ms, about 1 s and about 2 s. Then run it.

Hints:
- Everything inside one boundary appears together; Which promise is the last to settle?; python3 run-demo.py challenge.jsx "wait:700" "wait:1000"

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
