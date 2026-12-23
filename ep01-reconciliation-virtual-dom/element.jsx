// JSX is just a function call. The result is a plain object describing what you want on screen.
function LineItem({ label, amount }) {
  return <li>{label}: KES {amount}</li>;
}

const element = <LineItem label="Chai" amount={350} />;
console.log(element);
console.log("type is the function itself:", element.type === LineItem);
