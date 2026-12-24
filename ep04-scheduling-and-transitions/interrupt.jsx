import { useState, useEffect, useTransition } from "react";
import { createRoot } from "react-dom/client";

const dishes = Array.from({ length: 300 }, (_, i) => `chai ${i + 1}`);

function SlowItem({ name, show }) {
  const end = performance.now() + 1;
  while (performance.now() < end) {} // 1 ms per row
  return show ? <li>{name}</li> : null; // show 3 rows; all 300 still cost time
}

function Results({ query }) {
  useEffect(() => {
    console.log(`committed results for "${query}"`);
  }, [query]);
  const shown = dishes.filter((d) => d.includes(query));
  return <ul>{shown.map((d, i) => <SlowItem key={d} name={d} show={i < 3} />)}</ul>;
}

function Search() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  function onChange(e) {
    setText(e.target.value);
    startTransition(() => setQuery(e.target.value));
  }

  return (
    <>
      <input placeholder="Search the menu" value={text} onChange={onChange} />
      <p>{isPending ? "Updating results..." : `Results for: ${query}`}</p>
      <Results query={query} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Search />);
