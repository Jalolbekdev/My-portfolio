import { useEffect } from "react";
import { Banner, ScrollIndicator } from "../Components";
import AboutPage from "./AboutPage";
import ServicesPage from "./ServicesPage";
import PartfolioPage from "./PartfolioPage";

function HomePage() {
  useEffect(() => {
    // 1-sahifa (Home) yuklangandayoq darhol ko'rinishi uchun
    const homeSheet = document.querySelector(".cards-stack__sheet--home");
    if (homeSheet) {
      homeSheet.classList.add("is-visible");
    }

    // Yangi varaq to'liq/sezilarli ko'ringanida undagi elementlarni animatsiyalash
    const sheets = document.querySelectorAll(".cards-stack__sheet");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            // Agar foydalanuvchi qaytib kelsa, qaytadan yumshoq ko'rinishi uchun
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    sheets.forEach((sheet) => observer.observe(sheet));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="cards-stack">
      {/* 1-Varoq: Home (Banner) */}
      <div id="home" className="cards-stack__wrapper cards-stack__wrapper--home">
        <section className="cards-stack__sheet cards-stack__sheet--home">
          <div className="cards-stack__sheet-inner">
            <Banner />
            <ScrollIndicator targetId="about" label="About" />
          </div>
        </section>
      </div>

      {/* 2-Varoq: About */}
      <div id="about" className="cards-stack__wrapper cards-stack__wrapper--about">
        <section className="cards-stack__sheet cards-stack__sheet--about">
          <div className="cards-stack__sheet-inner">
            <AboutPage />
            <ScrollIndicator targetId="services" label="Services" />
          </div>
        </section>
      </div>

      {/* 3-Varoq: Services */}
      <div id="services" className="cards-stack__wrapper cards-stack__wrapper--services">
        <section className="cards-stack__sheet cards-stack__sheet--services">
          <div className="cards-stack__sheet-inner">
            <ServicesPage />
            <ScrollIndicator targetId="portfolio" label="Portfolio" />
          </div>
        </section>
      </div>

      {/* 4-Varoq: Portfolio */}
      <div id="portfolio" className="cards-stack__wrapper cards-stack__wrapper--portfolio">
        <section className="cards-stack__sheet cards-stack__sheet--portfolio">
          <div className="cards-stack__sheet-inner">
            <PartfolioPage />
          </div>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
