import { Link } from "react-router";
import { SearchIcon, MenuIcon, CloseIcon } from "../assets/icons";
import FixedTexts from "./FixedTexts";
import { HeaderNavItem } from "../Utils/data";
import { useContext, useEffect, useRef, useState } from "react";
import { LangContext } from "../Contexts/LangContext";
import { useLanguage } from "../hooks/useLanguage";

function Header() {
  const [menu, setMenu] = useState(false);
  const { setLanguage, lang } = useContext(LangContext);
  const { t } = useLanguage();
  return (
    <header className="header">
      <div className="container">
        <div className="header__wrap">
          <div className="header__languages">
            <button
              className={`header__languages-title ${lang === "UZ" ? "active" : ""}`}
              onClick={(e) => setLanguage(e.target.innerText)}
            >
              Uz
            </button>
            <button
              className={`header__languages-title ${lang === "EN" ? "active" : ""}`}
              onClick={(e) => setLanguage(e.target.innerText)}
            >
              En
            </button>
          </div>
          <Link to={"/"} className="header__logo">
            jalolbekde<span>v</span>
          </Link>
          <div className="header__right">
            <div className="header__search">
              <SearchIcon />
            </div>
            <div className="header__menu">
              <span className="header__menu-title">
                {!menu ? "menu" : lang === "UZ" ? "yopish" : "close"}
              </span>
              <span className="header__menu-btn" onClick={() => setMenu(!menu)}>
                {!menu ? <MenuIcon /> : <CloseIcon />}
              </span>
            </div>

            <div className={`header__menu-hidden ${menu ? "hidden" : ""}`}>
              <button
                className={`header__languages-item ${lang === "UZ" ? "active" : ""}`}
                onClick={(e) => setLanguage(e.target.innerText)}
              >
                Uz
              </button>
              <button
                className={`header__languages-item ${lang === "EN" ? "active" : ""}`}
                onClick={(e) => setLanguage(e.target.innerText)}
              >
                En
              </button>
              {HeaderNavItem.map((elem) => (
                <Link
                  to={elem.title}
                  key={elem.id}
                  className="header__menu-nav-item"
                  onClick={() => setMenu(!menu)}
                >
                  <span>{t(elem.title)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <FixedTexts />
      </div>
    </header>
  );
}

export default Header;
