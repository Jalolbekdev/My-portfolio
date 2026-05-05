import { Header } from "./Components";
import { routes } from "./Routers/routes";
import { Route, Routes } from "react-router";

function App() {
  return (
    <>
      <Header />
      <div className="main">
        <Routes>
          {routes.map((route) => (
            <Route path={route.path} element={route.element} key={route.path} />
          ))}
        </Routes>
      </div>
    </>
  );
}

export default App;
