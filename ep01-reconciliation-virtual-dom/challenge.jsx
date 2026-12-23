import { useState } from "react";
import { createRoot } from "react-dom/client";

// Your turn: predict how many DOM changes each click makes, and which type they are. Then run it.
let changes = [];
new MutationObserver((list) => changes.push(...list)).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
const report = (what, before = []) => setTimeout(() => {
  const added = changes.reduce((n, c) => n + c.addedNodes.length, 0);
  const removed = changes.reduce((n, c) => n + c.removedNodes.length, 0);
  const text = changes.filter((c) => c.type === "characterData").length;
  const attrs = changes.filter((c) => c.type === "attributes").length;
  const kept = before.filter((el) => el.isConnected).length;
  console.log(`${what}: nodes added ${added}, removed ${removed}, text edits ${text}, attribute edits ${attrs}` + (before.length ? `, same <li> elements kept ${kept} of ${before.length}` : ""));
  changes = [];
}, 50);

function Tip() {
  const [percent, setPercent] = useState(10);
  const [show, setShow] = useState(true);
  return (
    <section>
      <p className={percent > 10 ? "big" : "normal"}>Tip: {percent} percent</p>
      {show && <p>Thank you!</p>}
      <button onClick={() => { changes = []; setPercent(20); report("20 percent"); }}>20 percent</button>
      <button onClick={() => { changes = []; setShow(false); report("Hide thanks"); }}>Hide thanks</button>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<Tip />);
