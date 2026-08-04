import {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";

interface TerminalContextType {
  registerSendInput: (fn: (data: string) => void) => void;
  sendCommand: (command: string) => void;
  isReady: boolean;
  setTerminalReady: (ready: boolean) => void;
}

const TerminalContext = createContext<TerminalContextType | null>(null);

export function TerminalProvider({ children }: { children: ReactNode }) {
  const sendInputRef = useRef<((data: string) => void) | null>(null);
  const [isReady, setIsReady] = useState(false);

  // ✅ Stable references via useCallback — won't retrigger effects that depend on them
  const registerSendInput = useCallback((fn: (data: string) => void) => {
    sendInputRef.current = fn;
  }, []);

  const sendCommand = useCallback((command: string) => {
    sendInputRef.current?.(command + "\r");
  }, []);

  const setTerminalReady = useCallback((ready: boolean) => {
    setIsReady(ready);
  }, []);

  return (
    <TerminalContext.Provider
      value={{ registerSendInput, sendCommand, isReady, setTerminalReady }}
    >
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const ctx = useContext(TerminalContext);
  if (!ctx) {
    throw new Error("useTerminal must be used inside TerminalProvider");
  }
  return ctx;
}