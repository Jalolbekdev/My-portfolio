import { useLanguage } from "../hooks/useLanguage";
import { BannerLentaBlack, BannerLentaText } from "../Utils/data";

function Banner() {
  const { t } = useLanguage();

  // Uzluksiz (seamless) marquee uchun elementlar ro'yxati
  const blackList = [...BannerLentaBlack, ...BannerLentaBlack, ...BannerLentaBlack];
  const textList = [...BannerLentaText, ...BannerLentaText, ...BannerLentaText];

  return (
    <section className="banner">
      <div className="container">
        <div className="banner__wrap">
          <p className="banner-title">
            {t("Code")}.<span>{t("Design")}</span>.<span>{t("Web")} </span>
            {t("Frontend")} {t("Developer")}. & <span className="banner-title__highlight">React {t("Apps")}</span>
          </p>

          {/* Lenta 1 (Qora lenta - Chapga silliq harakatlanadi) */}
          <div className="banner__strap banner__strap--1">
            <div className="banner__strap-track banner__strap-track--left">
              <div className="banner__strap-group">
                {blackList.map((item, index) => (
                  <div key={`b1-${index}`} className="banner__strap-item">
                    <span className="banner__strap-text">{item}</span>
                    <span className="banner__strap-circle"></span>
                  </div>
                ))}
              </div>
              <div className="banner__strap-group" aria-hidden="true">
                {blackList.map((item, index) => (
                  <div key={`b2-${index}`} className="banner__strap-item">
                    <span className="banner__strap-text">{item}</span>
                    <span className="banner__strap-circle"></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lenta 2 (Oq lenta - O'ngga silliq harakatlanadi, 1-lentani kesib o'tadi) */}
          <div className="banner__strap banner__strap--2">
            <div className="banner__strap-track banner__strap-track--right">
              <div className="banner__strap-group">
                {textList.map((item, index) => (
                  <div key={`t1-${index}`} className="banner__strap-item">
                    <span className="banner__strap-text">{item}</span>
                    <span className="banner__strap-circle"></span>
                  </div>
                ))}
              </div>
              <div className="banner__strap-group" aria-hidden="true">
                {textList.map((item, index) => (
                  <div key={`t2-${index}`} className="banner__strap-item">
                    <span className="banner__strap-text">{item}</span>
                    <span className="banner__strap-circle"></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <span className="banner__bg-title">j</span>
          <span className="banner__bg-circle">
            <img src="/image/SHOWCirlce-img.png" alt="Showcase circle graphic" />
          </span>
        </div>
      </div>
    </section>
  );
}

export default Banner;
