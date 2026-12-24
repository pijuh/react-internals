import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const order = [];

// Mistake: changing outside data during render. Render must be pure.
function Receipt() {
  order.push("Samosa");
  return <p>Items in the order: {order.length}</p>;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Receipt />
  </StrictMode>,
);
