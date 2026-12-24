import { renderToString } from "react-dom/server";
import Counter from "./Counter.jsx";

const html = renderToString(<Counter />);
console.log(html);
