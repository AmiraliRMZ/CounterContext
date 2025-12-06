// CounterButton.tsx
import { useCounter } from "./CounterContext";

export default function CounterButton() {
  const { increment, decrease } = useCounter();

  return (
    <>
      <button onClick={increment}className="px-4 py-2 mr-2 bg-green-600 text-white rounded-md hover:bg-green-700 active:scale-95 transition">Increase</button>
      <button onClick={decrease}className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 active:scale-95 transition">Decrease</button>
    </>
  );
}
