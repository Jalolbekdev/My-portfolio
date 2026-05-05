import { useContext } from "react";
import { LangContext } from "../Contexts/LangContext";
import { translateData } from "../Utils/translate";

export function useLanguage(str) {
  const { lang } = useContext(LangContext);
  const res = (key) => translateData[key][lang];

  return { t: res };
}
