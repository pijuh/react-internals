import { useState, useTransition } from "react";
import { createRoot } from "react-dom/client";

// Your turn: predict every Console line for the first load and for ONE click on "Hot drinks".
// Then run: python3 run-demo.py challenge.jsx "click:Hot drinks"
function Menu() {
  const [count, setCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [isPending, startTransition] = useTransition();
  console.log(`render: count=${count} filter=${filter} pending=${isPending}`);

  function onClick() {
    startTransition(() => {
      setFilter("hot");
    });
    setCount((c) => c + 1);
  }

  return <button onClick={onClick}>Hot drinks</button>;
}

createRoot(document.getElementById("root")).render(<Menu />);
