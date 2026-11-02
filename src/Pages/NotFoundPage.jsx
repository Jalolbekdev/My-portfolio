import { Link } from "react-router";
import { useLanguage } from "../hooks/useLanguage";

function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="notfound">
      <Link to="/" className="notfound-btn">
        {t("Home")}
      </Link>
      <img src="/video/404animation.gif" alt="404 Page Not Found animation" />
    </div>
  );
}

export default NotFoundPage;
