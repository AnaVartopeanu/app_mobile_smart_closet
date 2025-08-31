import React, { createContext, PropsWithChildren, useContext, useState } from "react";

export type ScanResult = { id: string; label: "tricou"|"pantaloni"|"jacheta"|"incaltaminte"|"accesoriu"; imageUri: string; color?: string; material?: string; };
type ScannerCtx = {
  last?: ScanResult;
  setLast: (r?: ScanResult) => void;
};
const ScannerContext = createContext<ScannerCtx>(null as any);
export const useScanner = () => useContext(ScannerContext);

export const ScannerProvider = ({ children }: PropsWithChildren) => {
  const [last, setLast] = useState<ScanResult|undefined>(undefined);
  return <ScannerContext.Provider value={{ last, setLast }}>{children}</ScannerContext.Provider>;
};
