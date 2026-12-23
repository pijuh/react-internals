import { useState } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  const [served, setServed] = useState(0);
  return <button onClick={() => setServed(served + 1)}>Served: {served}</button>;
}

// Switching the wrapper from <div> to <section> changes the element TYPE, so React throws the subtree away.
function App() {
  const [fancy, setFancy] = useState(false);
  const Wrapper = fancy ? "section" : "div";
  return (
    <>
      <Wrapper>
        <Counter />
      </Wrapper>
      <button onClick={() => setFancy(!fancy)}>Switch wrapper</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
