import { Suspense, use } from "react";
import { createRoot } from "react-dom/client";
import { fetchOnce } from "./data.js";

function Menu() {
  const menu = use(fetchOnce("menu", 500, ["Chai", "Mandazi"]));
  return <p>Menu: {menu.join(", ")}</p>;
}

function Reviews() {
  const reviews = use(fetchOnce("reviews", 1500, ["Best chai in town"]));
  return <p>Reviews: {reviews.join(", ")}</p>;
}

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Menu />
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </Suspense>
  );
}

createRoot(document.getElementById("root")).render(<App />);
