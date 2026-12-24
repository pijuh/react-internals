export default function Clock() {
  const now = new Date().toISOString().slice(11, 23);
  return <p>Rendered at {now}</p>;
}
