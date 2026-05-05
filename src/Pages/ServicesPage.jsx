import  { useContext } from "react";
import { ServicesContent } from "../Utils/data";
import { LangContext } from "../Contexts/LangContext";
import { useLanguage } from "../hooks/useLanguage";

function ServicesPage() {
  
  const {lang}=useContext(LangContext)
  const {t}=useLanguage()
  return (
    <section className="services">
      <div className="container">
        <div className="services__wrap">
          <p className="services__title">{t("Services")}</p>
          <div className="services__main">
            <p className="services__auther">S</p>
            {ServicesContent.map((item) => {
              return (
                <div className="services__content" key={item.id}>
                  <p className="services__content-title">{lang === "UZ" ? item.title_uz : item.title}</p>
                  <p className="services__content-subtitle">{lang ==="UZ"?item.subtitle_uz: item.subtitle}</p>
                  <button className="services__content-btn">{t("know")}</button>
                </div>
              );
            })}
          </div>
          <p className="services__subtitle">
            the cre8tive
          </p>
        </div>
      </div>
    </section>
  );
}

export default ServicesPage;
