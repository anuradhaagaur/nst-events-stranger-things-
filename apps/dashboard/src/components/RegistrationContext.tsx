"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

export type RegistrationSelection = {
  type: "event" | "pass" | "general";
  label: string;
};

interface RegistrationContextValue {
  isOpen: boolean;
  selection: RegistrationSelection;
  openRegistration: (selection?: RegistrationSelection) => void;
  closeRegistration: () => void;
}

const DEFAULT_SELECTION: RegistrationSelection = {
  type: "general",
  label: "NST Events 2027 — Pune Campus",
};

const RegistrationContext = createContext<RegistrationContextValue | null>(null);

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selection, setSelection] = useState<RegistrationSelection>(DEFAULT_SELECTION);

  const openRegistration = useCallback((next?: RegistrationSelection) => {
    setSelection(next ?? DEFAULT_SELECTION);
    setIsOpen(true);
  }, []);

  const closeRegistration = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <RegistrationContext.Provider
      value={{ isOpen, selection, openRegistration, closeRegistration }}
    >
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) {
    throw new Error("useRegistration must be used inside RegistrationProvider");
  }
  return ctx;
}
