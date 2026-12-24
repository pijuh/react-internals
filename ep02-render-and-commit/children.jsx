import { memo, useState } from "react";
import { createRoot } from "react-dom/client";

let plainRenders = 0, memoRenders = 0;

function Logo() {
  plainRenders++;
  console.log(`Logo rendered ${plainRenders} time(s)`);
  return <h1>Seeker Cafe</h1>;
}

const MemoLogo = memo(function MemoLogo() {
  memoRenders++;
  console.log(`MemoLogo rendered ${memoRenders} time(s)`);
  return <h2>Seeker Cafe (memo)</h2>;
});

function App() {
  const [served, setServed] = useState(0);
  return (
    <>
      <Logo />
      <MemoLogo />
      <button onClick={() => setServed(served + 1)}>Served: {served}</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
