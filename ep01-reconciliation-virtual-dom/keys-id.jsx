import { useState } from "react";
import { createRoot } from "react-dom/client";

// key={item.id}: React matches lines by identity.
// Each line has an uncontrolled input: the typed note lives in the DOM element, not in state.
function Order() {
  const [items, setItems] = useState([{ id: 1, label: "Chai" }, { id: 2, label: "Samosa" }]);
  return (
    <>
      <ul>
        {items.map((item, index) => (
          <li key={item.id}>
            {item.label} <input placeholder="Note" />
          </li>
        ))}
      </ul>
      <button onClick={() => setItems([{ id: 3, label: "Mandazi" }, ...items])}>Add Mandazi at the top</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Order />);
