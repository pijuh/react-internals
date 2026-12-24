import { Suspense, use } from "react";
import { createRoot } from "react-dom/client";

let renders = 0;

function Menu() {
  console.log("Menu render", ++renders);
  const menu = use(new Promise((resolve) => setTimeout(() => resolve(["Chai", "Mandazi"]), 300)));
  return <p>{menu.join(", ")}</p>;
}

createRoot(document.getElementById("root")).render(
  <Suspense fallback={<p>Loading menu...</p>}>
    <Menu />
  </Suspense>
);
