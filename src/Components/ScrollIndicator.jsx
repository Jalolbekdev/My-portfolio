import { useLanguage } from "../hooks/useLanguage";

function ScrollIndicator({ targetId, label }) {
  const { t } = useLanguage();

  const handleScrollClick = () => {
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const displayLabel = label ? t(label) || label : t("ScrollDown") || "Scroll";

  return (
    <button
      type="button"
      className="scroll-indicator"
      onClick={handleScrollClick}
      aria-label={`Scroll to ${displayLabel}`}
      title={`Scroll to ${displayLabel}`}
    >
      <div className="scroll-indicator__mouse">
        <span className="scroll-indicator__wheel"></span>
      </div>
      <div className="scroll-indicator__arrows">
        <span className="scroll-indicator__arrow"></span>
        <span className="scroll-indicator__arrow"></span>
      </div>
      <span className="scroll-indicator__text">
        {displayLabel}
      </span>
    </button>
  );
}

export default ScrollIndicator;
