# React Internals #1: Reconciliation and the Virtual DOM

React Internals · Episode 1 · Level 3

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/react-internals/episode/1

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Browser demos use `run-demo.py` (Python 3 + Playwright: `pip install playwright && python -m playwright install chromium`).

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
npx esbuild element.jsx --bundle --platform=node --format=esm --jsx=automatic --log-level=warning --outfile=build/element.mjs && node build/element.mjs
python3 run-demo.py mutations.jsx "click:Discount Chai" "click:Rebuild by hand"
python3 run-demo.py keys-index.jsx "type:Note=extra hot" "click:Add Mandazi at the top"
python3 run-demo.py keys-id.jsx "type:Note=extra hot" "click:Add Mandazi at the top"
python3 run-demo.py type-change.jsx "click:Served: 0" "click:Served: 1" "click:Switch wrapper"
python3 run-demo.py challenge.jsx "click:20 percent" "click:Hide thanks"
```

## Your turn

Open challenge.jsx. Predict, for each button, how many DOM nodes are added or removed, how many text edits and how many attribute edits happen. Then run: python3 run-demo.py challenge.jsx "click:20 percent" "click:Hide thanks"

Hints:
- Same type, same position: React keeps the node; Changing className is an attribute edit; Removing a conditional element removes one node

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
