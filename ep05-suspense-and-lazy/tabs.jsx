import { Suspense, use, useState, useTransition } from "react";
import { createRoot } from "react-dom/client";
import { fetchOnce } from "./data.js";

function Tab({ name }) {
  const text = use(fetchOnce(name, 800, `${name} loaded`));
  return <p>{text}</p>;
}

function App() {
  const [tab, setTab] = useState("Menu");
  const [isPending, startTransition] = useTransition();
  return (
    <>
      <button onClick={() => setTab("Orders")}>Orders</button>
      <button onClick={() => startTransition(() => setTab("Reviews"))}>Reviews</button>
      <div style={{ opacity: isPending ? 0.5 : 1 }}>
        <Suspense fallback={<p>Loading tab...</p>}>
          <Tab name={tab} />
        </Suspense>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
