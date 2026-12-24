// A toy model of Suspense (not React's source): a component that isn't ready THROWS its promise.
let menu = null;
const loading = new Promise((resolve) => setTimeout(() => { menu = ["Chai", "Mandazi"]; resolve(); }, 500));

function Menu() {
  if (menu === null) throw loading;          // "suspend": not ready yet
  return "Menu: " + menu.join(", ");
}

function Suspense(child, fallback) {
  try {
    return child();
  } catch (thrown) {
    if (thrown instanceof Promise) {
      thrown.then(() => console.log("retry  ->", Suspense(child, fallback)));
      return fallback;                        // show the fallback for now
    }
    throw thrown;                             // real errors go to error boundaries
  }
}

console.log("render ->", Suspense(Menu, "Loading menu..."));
