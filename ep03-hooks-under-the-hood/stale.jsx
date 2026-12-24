import { useState } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  const [served, setServed] = useState(0);

  function plusThree() {
    setServed(served + 1);
    setServed(served + 1);
    setServed(served + 1);
  }

  function plusThreeUpdater() {
    setServed((s) => s + 1);
    setServed((s) => s + 1);
    setServed((s) => s + 1);
  }

  return (
    <>
      <p>Served: {served}</p>
      <button onClick={plusThree}>Add 3 with a value</button>
      <button onClick={plusThreeUpdater}>Add 3 with an updater</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Counter />);
