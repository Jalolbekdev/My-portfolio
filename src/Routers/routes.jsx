import {
  AboutPage,
  HomePage,
  PartfolioPage,
  ServicesPage,
  NotFoundPage,
} from "../Pages";

export const routes = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/services",
    element: <ServicesPage />,
  },
  {
    path: "/portfolio",
    element: <PartfolioPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
];
