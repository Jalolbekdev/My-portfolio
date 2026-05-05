import ArrowUpIcon from "../assets/icons/ArrowUpIcon";
import { useLanguage } from "../hooks/useLanguage";
import { PortfiloProducts } from "../Utils/data";
import { span } from "framer-motion/client";

function PartfolioPage() {
  const { t } = useLanguage();
  return (
    <section className="partfolio">
      <div className="container">
        <div className="partfolio__wrap">
          <p className="partfolio__title">Portfolio</p>
          <div className="partfolio__main">
            <p className="partfolio__auther">P</p>
            {PortfiloProducts.map((item) => {
              return (
                <div className="partfolio__product" key={item.id}>
                  <img
                    src={item.image}
                    alt="image"
                    className="partfolio__product-img"
                  />
                  <p className="partfolio__product-title"> {item.title}</p>
                  <div className="partfolio__product-sikills">
                    {item.skills.map((e) => (
                      <span>{e}</span>
                    ))}
                  </div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="partfolio__product-btn"
                  >
                    Link <ArrowUpIcon />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PartfolioPage;
