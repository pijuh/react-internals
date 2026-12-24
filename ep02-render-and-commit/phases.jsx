import { useEffect, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Total({ amount }) {
  console.log(`render Total (${amount})`);
  useLayoutEffect(() => console.log("layout effect Total: DOM updated, not painted yet"));
  useEffect(() => console.log("effect Total: after paint"));
  return <p>Total: KES {amount}</p>;
}

function App() {
  const [amount, setAmount] = useState(470);
  console.log(`render App (${amount})`);
  useLayoutEffect(() => console.log("layout effect App"));
  useEffect(() => console.log("effect App"));
  return (
    <>
      <Total amount={amount} />
      <button onClick={() => { console.log("--- click"); setAmount(550); }}>Add Samosa</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
