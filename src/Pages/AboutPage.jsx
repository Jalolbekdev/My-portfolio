import { useLanguage } from "../hooks/useLanguage";

function AboutPage() {
  const { t } = useLanguage();
  return (
    <div className="about">
      <div className="container">
        <div className="about__wrap">
          <p className="about-title">{t("Aboutus")}</p>
          <div className="about__content">
            <p className="about__content-auther">A</p>
            <div className="about__content-main">
              <p className="about__content-title">{t("Hello")}</p>
              <p className="about__content-subtitle">
                {t("aboutsubtitle")} <span className="box"></span>
              </p>
              <a
                href="https://t.me/jalolbek_077"
                target="_blank"
                rel="noopener noreferrer"
                className="about__content-btn"
              >
                <span>{t("contact")}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
