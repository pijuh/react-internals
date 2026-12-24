import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const clicks = useRef(0);      // survives renders, changing it does NOT render
  const [shown, setShown] = useState(0);
  return (
    <>
      <p>Shown: {shown} | ref holds: {clicks.current}</p>
      <button onClick={() => { clicks.current++; console.log("ref is now", clicks.current); }}>Count silently</button>
      <button onClick={() => setShown(clicks.current)}>Show it</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
