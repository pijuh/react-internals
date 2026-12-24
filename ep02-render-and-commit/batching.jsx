import { useState } from "react";
import { createRoot } from "react-dom/client";

let renders = 0;

function App() {
  const [items, setItems] = useState(2);
  const [tip, setTip] = useState(10);
  const [note, setNote] = useState("");
  renders++;
  console.log(`render #${renders}: items ${items}, tip ${tip}, note "${note}"`);

  function update() {
    setItems(3);
    setTip(20);
    setNote("extra hot");
  }

  function updateLater() {
    setTimeout(() => {
      setItems(4);
      setTip(0);
      setNote("no sugar");
    }, 0);
  }

  return (
    <>
      <button onClick={update}>Three updates</button>
      <button onClick={updateLater}>Three updates in a timer</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
