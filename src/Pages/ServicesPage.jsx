import { useContext } from "react";
import { ServicesContent } from "../Utils/data";
import { LangContext } from "../Contexts/LangContext";
import { useLanguage } from "../hooks/useLanguage";
import ArrowUpIcon from "../assets/icons/ArrowUpIcon";

function ServicesPage() {
  const { lang } = useContext(LangContext);
  const { t } = useLanguage();
  const currentLang = (lang || "UZ").toUpperCase();

  return (
    <section className="services">
      <div className="container">
        <div className="services__wrap">
          <p className="services__title">{t("Services")}</p>
          <div className="services__main">
            <p className="services__auther">S</p>
            {ServicesContent.map((item, index) => (
              <div className="services__content" key={item.id}>
                <div className="services__content-header">
                  <span className="services__content-number">0{index + 1}</span>
                  <span className="services__content-icon">
                    <ArrowUpIcon />
                  </span>
                </div>
                <h3 className="services__content-title">
                  {currentLang === "UZ" ? item.title_uz : item.title}
                </h3>
                <p className="services__content-subtitle">
                  {currentLang === "UZ" ? item.subtitle_uz : item.subtitle}
                </p>
                <div className="services__content-footer">
                  <button type="button" className="services__content-btn">
                    <span>{t("know")}</span>
                    <span className="services__content-btn-arrow">&rarr;</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="services__subtitle">the cre8tive</p>
        </div>
      </div>
    </section>
  );
}

export default ServicesPage;
