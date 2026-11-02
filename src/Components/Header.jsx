import { Link, useLocation } from "react-router";
import { SearchIcon, MenuIcon, CloseIcon } from "../assets/icons";
import FixedTexts from "./FixedTexts";
import { HeaderNavItem } from "../Utils/data";
import { useContext, useState, useEffect } from "react";
import { LangContext } from "../Contexts/LangContext";
import { useLanguage } from "../hooks/useLanguage";

function Header() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setLanguage, lang } = useContext(LangContext);
  const { t } = useLanguage();
  const location = useLocation();
  const currentLang = (lang || "UZ").toUpperCase();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu ochiq paytida orqa fondagi scrollni to'xtatish
  useEffect(() => {
    if (menu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  const handleNavItemClick = (e, path) => {
    setMenu(false);
    const targetId = path === "/" || path === "/home" ? "home" : path.replace("/", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement && (location.pathname === "/" || location.pathname === "/home")) {
      e.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="container">
        <div className="header__wrap">
          <div className="header__left">
            <div className="header__languages">
              <button
                type="button"
                aria-label="Switch to Uzbek language"
                className={`header__languages-title ${currentLang === "UZ" ? "active" : ""}`}
                onClick={() => setLanguage("UZ")}
              >
                Uz
              </button>
              <button
                type="button"
                aria-label="Switch to English language"
                className={`header__languages-title ${currentLang === "EN" ? "active" : ""}`}
                onClick={() => setLanguage("EN")}
              >
                En
              </button>
            </div>
          </div>

          <Link to="/" className="header__logo">
            jalolbekde<span>v</span>
          </Link>

          <div className="header__right">
            <div className="header__search" title="Search">
              <SearchIcon />
            </div>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              className="header__menu"
              onClick={() => setMenu(!menu)}
            >
              <span className="header__menu-title">
                {!menu ? "menu" : currentLang === "UZ" ? "yopish" : "close"}
              </span>
              <span className="header__menu-icon">
                {!menu ? <MenuIcon /> : <CloseIcon />}
              </span>
            </button>
          </div>
        </div>
        <FixedTexts />
      </div>

      {/* Fullscreen Mobile & Desktop Navigation Overlay */}
      <div className={`header__menu-hidden ${menu ? "open" : ""}`}>
        <div className="header__menu-overlay-header">
          <Link to="/" className="header__logo" onClick={() => setMenu(false)}>
            jalolbekde<span>v</span>
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="header__menu-close-btn"
            onClick={() => setMenu(false)}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="header__menu-languages-pill">
          <button
            type="button"
            aria-label="Switch to Uzbek"
            className={`header__menu-lang-btn ${currentLang === "UZ" ? "active" : ""}`}
            onClick={() => setLanguage("UZ")}
          >
            O'zbekcha
          </button>
          <button
            type="button"
            aria-label="Switch to English"
            className={`header__menu-lang-btn ${currentLang === "EN" ? "active" : ""}`}
            onClick={() => setLanguage("EN")}
          >
            English
          </button>
        </div>

        <nav className="header__menu-nav">
          {HeaderNavItem.map((elem, idx) => (
            <Link
              to={elem.path || "/"}
              key={elem.id}
              className="header__menu-nav-item"
              onClick={(e) => handleNavItemClick(e, elem.path || "/")}
            >
              <span className="header__menu-nav-num">0{idx + 1}</span>
              <span className="header__menu-nav-text">{t(elem.title)}</span>
            </Link>
          ))}
        </nav>

        <div className="header__menu-socials">
          <a
            href="https://github.com/Jalolbekdev"
            target="_blank"
            rel="noopener noreferrer"
          >
            Github
          </a>
          <a
            href="https://www.linkedin.com/in/jalolbek-dosumbetov-b57831385/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://www.upwork.com/freelancers/~0103d0d495a28df838"
            target="_blank"
            rel="noopener noreferrer"
          >
            Upwork
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
