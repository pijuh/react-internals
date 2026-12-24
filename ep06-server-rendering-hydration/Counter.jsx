import { useState, useEffect } from "react";

export default function Counter() {
  const [served, setServed] = useState(0);
  useEffect(() => {
    console.log("effect ran in the browser");
  }, []);
  console.log("render Counter, served =", served);
  return (
    <main>
      <h1>Seeker Cafe</h1>
      <button onClick={() => setServed(served + 1)}>Served: {served}</button>
    </main>
  );
}
