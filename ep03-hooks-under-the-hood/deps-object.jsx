import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

let plainRuns = 0, memoRuns = 0;

function App() {
  const [served, setServed] = useState(0);
  const options = { currency: "KES" };                       // a new object on every render
  const memoOptions = useMemo(() => ({ currency: "KES" }), []); // the same object every render

  useEffect(() => { plainRuns++; console.log(`effect with a new object ran ${plainRuns} time(s)`); }, [options]);
  useEffect(() => { memoRuns++; console.log(`effect with useMemo ran ${memoRuns} time(s)`); }, [memoOptions]);

  return <button onClick={() => setServed(served + 1)}>Served: {served}</button>;
}

createRoot(document.getElementById("root")).render(<App />);
