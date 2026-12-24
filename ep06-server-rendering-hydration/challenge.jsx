// Your turn: predict the server HTML, and what happens when the browser hydrates it.
// Then fix it so the page says "Hello from the browser" after hydration, with no hydration error.
// Run: python3 ssr-demo.py challenge.jsx --client-delay 300 "wait:600"
export default function Greeting() {
  const where = typeof window === "undefined" ? "server" : "browser";
  return <p>Hello from the {where}</p>;
}
