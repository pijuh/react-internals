// A toy version of how React stores hooks: one array per component, read in call order.
// Not React's real code. Just the idea.
let slots = [];
let index = 0;

function useState(initial) {
  const i = index++;
  if (!(i in slots)) slots[i] = initial;
  const set = (value) => { slots[i] = value; };
  return [slots[i], set];
}

function render(component, label) {
  index = 0;
  const result = component();
  console.log(label, JSON.stringify(result), "slots:", JSON.stringify(slots));
}

let showTip = false;
function Receipt() {
  const [customer, setCustomer] = useState("guest");
  if (showTip) {
    const [tip] = useState(10); // a hook inside an if
    return { customer, tip };
  }
  const [items, setItems] = useState(2);
  if (customer === "guest") { setCustomer("Wanjiku"); setItems(3); }
  return { customer, items };
}

render(Receipt, "render 1:");
render(Receipt, "render 2:");
showTip = true;
render(Receipt, "render 3:");
