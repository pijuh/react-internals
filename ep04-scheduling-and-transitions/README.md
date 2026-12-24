# React Internals #4: Scheduling and Transitions

React Internals · Episode 4 · Level 3

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react-internals/episode/4

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Browser demos use `run-demo.py` (Python 3 + Playwright: `pip install playwright && python -m playwright install chromium`).

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
python3 run-demo.py two-passes.jsx "type:Search the menu=chai"
python3 run-demo.py interrupt.jsx "now-type:Search the menu=c" "wait:1500" "type:Search the menu=hai" "wait:2500"
```

## Your turn

Open challenge.jsx. One click calls setFilter inside startTransition, then setCount outside it. Predict every Console line for the first load and for one click on Hot drinks, including isPending. Then run it.

Hints:
- Which update is urgent?; isPending is true during the urgent pass; python3 run-demo.py challenge.jsx "click:Hot drinks"

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
