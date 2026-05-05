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
    path: "/HOME",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/Services",
    element: <ServicesPage />,
  },
  {
    path: "/Portfolio",
    element: <PartfolioPage />,
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
];
