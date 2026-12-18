import { createContext, useEffect, useState } from "react";
import { lamps as initialLamps } from "../data/lamps.js";
import { getLamps } from "../api/LampsApi.js";

export const LampsContext = createContext();

export function LampsProvider({ children }) {
  // Початково беремо initialLamps, а потім оновлюємо даними з REST API
  const [lamps, setLamps] = useState(initialLamps);

  useEffect(() => {
    getLamps()
      .then((data) => setLamps(data))
      .catch(() => {}); // якщо бекенд вимкнений, залишаються початкові дані
  }, []);

  return (
    <LampsContext.Provider value={{ lamps, setLamps }}>
      {children}
    </LampsContext.Provider>
  );
}