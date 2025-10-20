// components/useClientOnlyValue.ts
import { useEffect, useState } from "react";

export function useClientOnlyValue<T>(serverValue: T, clientValue: T): T {
  const [value, setValue] = useState<T>(serverValue);
  useEffect(() => {
    setValue(clientValue);
  }, [clientValue]);
  return value;
}

// This function is web-only as native doesn't currently support server (or build-time) rendering.
export function useClientOnlyValue<S, C>(server: S, client: C): S | C {
  return client;
}
