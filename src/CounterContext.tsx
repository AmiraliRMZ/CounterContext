// CounterContext.tsx
import { createContext, useContext, useState } from "react";

interface CounterContextType {
  count: number;
  increment: () => void;
  decrease: () => void;
}

const CounterContext = createContext<CounterContextType | null>(null);

export function CounterProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);

  return (
    <CounterContext.Provider value={{ count, increment, decrease }}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounter() {
  const ctx = useContext(CounterContext);
  if (!ctx) throw new Error("useCounter باید داخل CounterProvider استفاده شود");
  return ctx;
}
