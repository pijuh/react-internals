import { useState, useEffect } from "react";

export default function ClockFixed() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date().toISOString().slice(11, 23));
  }, []);
  return <p>Rendered at {now ?? "…"}</p>;
}
