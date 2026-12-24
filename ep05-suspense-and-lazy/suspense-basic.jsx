import { Suspense, use } from "react";
import { createRoot } from "react-dom/client";
import { fetchOnce } from "./data.js";

function Menu() {
  const menu = use(fetchOnce("menu", 1000, ["Chai", "Mandazi", "Samosa"]));
  return <ul>{menu.map((d) => <li key={d}>{d}</li>)}</ul>;
}

function App() {
  return (
    <>
      <h1>Seeker Cafe</h1>
      <Suspense fallback={<p>Loading menu...</p>}>
        <Menu />
      </Suspense>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
