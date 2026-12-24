import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

// Mistake: the interval's function was created in the first render, so it always sees seconds = 0.
function Stuck() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds(seconds + 1), 300);
    return () => clearInterval(id);
  }, []);
  return <p>Stuck timer: {seconds}</p>;
}

function Fixed() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 300);
    return () => clearInterval(id);
  }, []);
  return <p>Updater timer: {seconds}</p>;
}

createRoot(document.getElementById("root")).render(<><Stuck /><Fixed /></>);
