import { useEffect, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";

// Your turn: predict every Console line, in order, for the first load and for one click.
function Line({ label }) {
  console.log(`render Line ${label}`);
  useEffect(() => console.log(`effect Line ${label}`));
  return <li>{label}</li>;
}

function List() {
  const [items, setItems] = useState(["Chai"]);
  console.log("render List");
  useLayoutEffect(() => console.log("layout effect List"));
  return (
    <>
      <ul>{items.map((i) => <Line key={i} label={i} />)}</ul>
      <button onClick={() => setItems([...items, "Samosa"])}>Add</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<List />);
