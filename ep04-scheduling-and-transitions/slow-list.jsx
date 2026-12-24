import { useState, useDeferredValue, memo } from "react";
import { createRoot } from "react-dom/client";

const dishes = Array.from({ length: 300 }, (_, i) => `chai ${i + 1}`);

function SlowItem({ name }) {
  const end = performance.now() + 1;
  while (performance.now() < end) {} // pretend each row is expensive: 1 ms
  return <li>{name}</li>;
}

function List({ query }) {
  const shown = dishes.filter((d) => d.includes(query));
  return <ul>{shown.map((d) => <SlowItem key={d} name={d} />)}</ul>;
}
const MemoList = memo(List);

function App({ mode }) {
  const [text, setText] = useState("");
  const deferredText = useDeferredValue(text);
  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      {mode === "blocking" && <List query={text} />}
      {mode === "deferred" && <MemoList query={deferredText} />}
      {mode === "deferred-no-memo" && <List query={deferredText} />}
    </>
  );
}

const mode = location.hash.slice(1) || "blocking";
createRoot(document.getElementById("root")).render(<App mode={mode} />);

// Test helper: type one key at a time, and time how long until the browser can paint the next frame.
window.measure = async (text) => {
  const input = document.querySelector("input");
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  const lags = [];
  for (const ch of text) {
    const t0 = performance.now();
    setValue.call(input, input.value + ch);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
    lags.push(Math.round(performance.now() - t0));
  }
  await new Promise((r) => setTimeout(r, 1500));
  return lags;
};
