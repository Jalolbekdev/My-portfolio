import { useState } from "react";
import { LangContext } from "./LangContext.js";

export { LangContext };

export function LangProvider({ children }) {
  const initialLang = (localStorage.getItem("lang") || "UZ").toUpperCase();
  const [lang, setLang] = useState(initialLang === "EN" ? "EN" : "UZ");

  const setLanguage = (value) => {
    const formatted = (value || "UZ").toUpperCase();
    const targetLang = formatted === "EN" ? "EN" : "UZ";
    localStorage.setItem("lang", targetLang);
    setLang(targetLang);
  };

  return (
    <LangContext.Provider value={{ lang, setLang, setLanguage }}>
      {children}
    </LangContext.Provider>
  );
}
