"use client";

import { useReducedMotion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type RecruiterCtx = {
  recruiter: boolean;
  toggleRecruiter: () => void;
  setRecruiter: (v: boolean) => void;
};

const Ctx = createContext<RecruiterCtx | null>(null);
const KEY = "lh-recruiter-mode";

export function RecruiterProvider({ children }: { children: React.ReactNode }) {
  const [recruiter, setRecruiterState] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(KEY) === "1") setRecruiterState(true);
  }, []);

  const setRecruiter = useCallback((v: boolean) => {
    setRecruiterState(v);
    localStorage.setItem(KEY, v ? "1" : "0");
    document.documentElement.dataset.recruiter = v ? "on" : "off";
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.recruiter = recruiter ? "on" : "off";
  }, [recruiter]);

  const toggleRecruiter = useCallback(
    () => setRecruiter(!recruiter),
    [recruiter, setRecruiter],
  );

  return (
    <Ctx.Provider value={{ recruiter, toggleRecruiter, setRecruiter }}>
      {children}
    </Ctx.Provider>
  );
}

export function useRecruiter() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useRecruiter must be used inside RecruiterProvider");
  return ctx;
}

/** True when heavy motion should be off: reduced-motion users or recruiter mode. */
export function useCalmMode() {
  const reduced = useReducedMotion();
  const { recruiter } = useRecruiter();
  return Boolean(reduced) || recruiter;
}
