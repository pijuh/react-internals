import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";

let renders = 0;

function Receipt() {
  renders++;
  console.log(`render Receipt, call #${renders}`);
  useEffect(() => {
    console.log("effect: subscribe");
    return () => console.log("cleanup: unsubscribe");
  }, []);
  return <p>Receipt</p>;
}

// Development only: StrictMode renders twice and runs effects twice, to expose impure code.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Receipt />
  </StrictMode>,
);
