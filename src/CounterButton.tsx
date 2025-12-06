// CounterButton.tsx
import { useCounter } from "./CounterContext";

export default function CounterButton() {
  const { increment } = useCounter();
  return <button onClick={increment}>Increase</button>;
}
