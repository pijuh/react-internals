# React Internals #2: Render and Commit Phases

React Internals · Episode 2 · Level 3

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react-internals/episode/2

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Browser demos use `run-demo.py` (Python 3 + Playwright: `pip install playwright && python -m playwright install chromium`).

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
python3 run-demo.py phases.jsx "click:Add Samosa"
python3 run-demo.py children.jsx "click:Served: 0" "click:Served: 1"
python3 run-demo.py batching.jsx "click:Three updates" "click:Three updates in a timer"
python3 run-demo.py strict.jsx
python3 run-demo.py impure-mistake.jsx
python3 run-demo.py challenge.jsx "click:Add"
```

## Your turn

Open challenge.jsx. Predict every Console line, in order, for the first load and for one click on Add. Then run: python3 run-demo.py challenge.jsx "click:Add"

Hints:
- Renders go parent first, top down; Layout effects run before effects; Each Line has its own effect, and effects run in order

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
