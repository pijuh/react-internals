# React Internals #3: Hooks Under the Hood

React Internals · Episode 3 · Level 3

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react-internals/episode/3

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Browser demos use `run-demo.py` (Python 3 + Playwright: `pip install playwright && python -m playwright install chromium`).

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node mini-hooks.js
python3 run-demo.py stale.jsx "click:Add 3 with a value" "click:Add 3 with an updater"
python3 run-demo.py stale-timer.jsx "wait:1700"
python3 run-demo.py deps-object.jsx "click:Served: 0" "click:Served: 1"
python3 run-demo.py ref.jsx "click:Count silently" "click:Count silently" "click:Show it"
python3 run-demo.py challenge.jsx "click:Click once"
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node mini-hooks.js
render 1: {"customer":"guest","items":2} slots: ["Wanjiku",3]
render 2: {"customer":"Wanjiku","items":3} slots: ["Wanjiku",3]
render 3: {"customer":"Wanjiku","tip":3} slots: ["Wanjiku",3]
```


## Your turn

Open challenge.jsx. One click runs four setServed calls: two with values, two with updater functions. Starting from 0, predict what Served shows. Then run it.

Hints:
- served is 0 for the whole handler; A value replaces whatever is queued so far; An updater runs on the result of everything queued before it

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
