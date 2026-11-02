import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { LangProvider } from "./Contexts/LangContext.jsx";
import App from "./App.jsx";
import "./assets/scss/style.scss";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LangProvider>
      <App />
    </LangProvider>
  </BrowserRouter>,
);
