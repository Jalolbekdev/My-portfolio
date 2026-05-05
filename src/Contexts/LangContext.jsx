import { createContext, useState } from "react";

export const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "UZ");

  const setLanguage = (value) => {
    localStorage.setItem("lang", value);
    setLang(value);
  };

  return (
    <LangContext.Provider value={{ lang, setLang, setLanguage }}>
      {children}
    </LangContext.Provider>
  );
}
