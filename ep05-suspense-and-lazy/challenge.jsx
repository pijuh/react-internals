import { Suspense, use } from "react";
import { createRoot } from "react-dom/client";
import { fetchOnce } from "./data.js";

// Your turn: predict what #root shows at about 300 ms, at about 1 second, and at about 2 seconds.
// Then run: python3 run-demo.py challenge.jsx "wait:700" "wait:1000"
function Price() {
  const price = use(fetchOnce("price", 600, 350));
  return <p>Chai: KES {price}</p>;
}

function Stock() {
  const stock = use(fetchOnce("stock", 1500, 12));
  return <p>In stock: {stock}</p>;
}

createRoot(document.getElementById("root")).render(
  <Suspense fallback={<p>Loading...</p>}>
    <Price />
    <Stock />
  </Suspense>
);
