import { Suspense, lazy, useState } from "react";
import { createRoot } from "react-dom/client";

// In a real app: lazy(() => import("./Reviews.jsx")) loads a separate file.
// Here the "file" arrives after 800 ms, so the loading state is easy to see.
const Reviews = lazy(
  () => new Promise((resolve) => setTimeout(() => resolve({ default: () => <p>Reviews: Best chai in town</p> }), 800))
);

function App() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow(true)}>Show reviews</button>
      {show && (
        <Suspense fallback={<p>Loading reviews...</p>}>
          <Reviews />
        </Suspense>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
