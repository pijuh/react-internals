import { useState } from "react";
import { createRoot } from "react-dom/client";

// Your turn: predict what Served shows after ONE click. Then run it.
function Counter() {
  const [served, setServed] = useState(0);
  function handle() {
    setServed(served + 5);
    setServed((s) => s + 1);
    setServed(served + 1);
    setServed((s) => s * 10);
  }
  return (
    <>
      <p>Served: {served}</p>
      <button onClick={handle}>Click once</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Counter />);
