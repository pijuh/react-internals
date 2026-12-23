import { useState } from "react";
import { createRoot } from "react-dom/client";

// Count real DOM changes after each click, with a MutationObserver.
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

function Receipt() {
  const [items, setItems] = useState([
    { id: 1, label: "Chai", amount: 350 },
    { id: 2, label: "Mandazi", amount: 120 },
    { id: 3, label: "Samosa", amount: 80 },
  ]);
  function discountChai() {
    const before = [...document.querySelectorAll("ul:first-child li")];
    changes = [];
    setItems(items.map((i) => (i.id === 1 ? { ...i, amount: 300 } : i)));
    report("React update", before);
  }
  function rebuildByHand() {
    const ul = document.querySelector("#plain");
    ul.innerHTML = items.map((i) => `<li>${i.label}: KES ${i.amount}</li>`).join("");
    const before = [...ul.querySelectorAll("li")];
    changes = [];
    ul.innerHTML = items.map((i) => `<li>${i.label}: KES ${i.amount}</li>`).join("");
    report("innerHTML rebuild", before);
  }
  return (
    <>
      <ul>
        {items.map((i) => (
          <li key={i.id}>{i.label}: KES {i.amount}</li>
        ))}
      </ul>
      <button onClick={discountChai}>Discount Chai</button>
      <ul id="plain"></ul>
      <button onClick={rebuildByHand}>Rebuild by hand</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Receipt />);
