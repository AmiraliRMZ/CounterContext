// CounterDisplay.tsx
import { useCounter } from "./CounterContext";

export default function CounterDisplay() {
  const { count } = useCounter();
  return <h1>Count: {count}</h1>;
}
