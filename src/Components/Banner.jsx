import { useContext } from "react";
import { useLanguage } from "../hooks/useLanguage";
import { BannerLentaBlack, BannerLentaText } from "../Utils/data";
function Banner() {
  const Marqueeitems = BannerLentaText.map((item) => {
    return (
      <>
        <span>{item}</span>
        <span className="circle"></span>
      </>
    );
  });
  const MarqueItemsblack = BannerLentaBlack.map((item) => {
    return (
      <>
        <span>{item}</span>
        <span className="circle"></span>
      </>
    );
  });

  const { t } = useLanguage();
  return (
    <section className="banner">
      <div className="container">
        <div className="banner__wrap">
          <p className="banner-title">
            {t("Code")}.<span>{t("Design")}</span>.<span>{t("Web")} </span>
            {t("Frontend")} {t("Developer")}. &react {t("Apps")}
          </p>
          <div className="banner__strap1">
            <div className="banner__strap1-content">
              <div className="banner__strap1-title">{MarqueItemsblack}</div>
              <div className="banner__strap1-title">{MarqueItemsblack}</div>
            </div>
          </div>
          <div className="banner__strap2">
            <div className="banner__strap2-content">
              <div className="banner__strap2-title">{Marqueeitems}</div>
              <div className="banner__strap2-title">{Marqueeitems}</div>
            </div>
          </div>
          <span className="banner__bg-title">j</span>
          <span className="banner__bg-circle">
            <img src="/image/SHOWCirlce-img.png" alt="img" />
          </span>
        </div>
      </div>
    </section>
  );
}

export default Banner;
