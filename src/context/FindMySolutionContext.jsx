import { createContext, useContext, useState } from 'react';

const FindMySolutionContext = createContext(null);

export function FindMySolutionProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState(null);

  function open(prefillData = null) {
    setPrefill(prefillData);
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
    setPrefill(null);
  }

  return (
    <FindMySolutionContext.Provider value={{ isOpen, prefill, open, close }}>
      {children}
    </FindMySolutionContext.Provider>
  );
}

export function useFindMySolution() {
  const ctx = useContext(FindMySolutionContext);
  if (!ctx) throw new Error('useFindMySolution must be used within FindMySolutionProvider');
  return ctx;
}
