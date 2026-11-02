import { useContext } from "react";
import ArrowUpIcon from "../assets/icons/ArrowUpIcon";
import { PortfiloProducts } from "../Utils/data";
import { LangContext } from "../Contexts/LangContext";
import { useLanguage } from "../hooks/useLanguage";

function PartfolioPage() {
  const { lang } = useContext(LangContext);
  const { t } = useLanguage();
  const currentLang = (lang || "UZ").toUpperCase();

  return (
    <section className="partfolio">
      <div className="container">
        <div className="partfolio__wrap">
          <p className="partfolio__title">{t("Portfolio")}</p>
          <div className="partfolio__main">
            <p className="partfolio__auther">P</p>
            {PortfiloProducts.map((item) => (
              <div className="partfolio__product" key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="partfolio__product-img"
                />
                <p className="partfolio__product-title">{item.title}</p>
                <div className="partfolio__product-skills">
                  {item.skills.map((skill, idx) => (
                    <span key={idx}>{skill}</span>
                  ))}
                </div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="partfolio__product-btn"
                >
                  <span>{currentLang === "UZ" ? "Ko'rish" : "Link"}</span>
                  <ArrowUpIcon />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PartfolioPage;
