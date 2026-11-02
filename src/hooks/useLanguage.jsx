import { useContext } from "react";
import { LangContext } from "../Contexts/LangContext";
import { translateData } from "../Utils/translate";

export function useLanguage() {
  const { lang } = useContext(LangContext);
  const currentLang = (lang || "UZ").toUpperCase();
  const res = (key) => translateData[key]?.[currentLang] || translateData[key]?.["UZ"] || key;

  return { t: res };
}
