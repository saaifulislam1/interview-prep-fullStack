import { useEffect, useState } from "react";

export function useDebouceValue<T>(value: T, dealayMs: number = 250): T {
  const [debouce, setDebounce] = useState<T>(value);

  useEffect(() => {
    const id: ReturnType<typeof setTimeout> = setTimeout(() => {
      setDebounce(value);
    }, dealayMs);
  }, [value, dealayMs]);
  return debouce;
}
