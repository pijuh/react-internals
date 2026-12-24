import { useState, startTransition } from "react";
import { createRoot } from "react-dom/client";

function Search() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  console.log(`render: text="${text}" query="${query}"`);

  function onChange(e) {
    setText(e.target.value);
    startTransition(() => {
      setQuery(e.target.value);
    });
  }

  return (
    <>
      <input placeholder="Search the menu" value={text} onChange={onChange} />
      <p>Results for: {query}</p>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Search />);
