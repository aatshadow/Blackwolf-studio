"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "es" | "en";

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const Ctx = createContext<LangCtx>({
  lang: "es",
  setLang: () => {},
  toggle: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const saved = (typeof window !== "undefined" &&
      window.localStorage.getItem("bws-lang")) as Lang | null;
    if (saved === "es" || saved === "en") setLangState(saved);
    else if (typeof navigator !== "undefined" && navigator.language.startsWith("en"))
      setLangState("en");
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") window.localStorage.setItem("bws-lang", l);
    if (typeof document !== "undefined") document.documentElement.lang = l;
  };

  const toggle = () => setLang(lang === "es" ? "en" : "es");

  return <Ctx.Provider value={{ lang, setLang, toggle }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}

/** Tiny helper: pick(lang, { es, en }) */
export function pick<T>(lang: Lang, dict: { es: T; en: T }): T {
  return dict[lang];
}
