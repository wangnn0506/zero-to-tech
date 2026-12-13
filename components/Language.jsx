"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const LanguageContext = createContext(null);
const titles = {
  "/": ["Nangoo · 个人技术作品集", "Nangoo · Technical Portfolio"],
  "/projects": ["项目 · Nangoo", "Projects · Nangoo"],
  "/about": ["关于 · Nangoo", "About · Nangoo"],
};
const storageKey = "nangoo-language";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("zh");
  const pathname = usePathname();

  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === "en") setLanguage("en");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
    const title = titles[pathname];
    if (title) document.title = title[language === "en" ? 1 : 0];
  }, [language, pathname]);

  function chooseLanguage(value) {
    setLanguage(value);
    try { localStorage.setItem(storageKey, value); } catch {}
  }

  return <LanguageContext.Provider value={{ language, chooseLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function Text({ zh, en }) {
  return useLanguage().language === "en" ? en : zh;
}
