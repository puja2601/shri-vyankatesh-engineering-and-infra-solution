import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import App from "./App.jsx";
import Hero from "./Pages/Hero.jsx";
import About from "./Pages/About.jsx";
import Products from "./Pages/MheProducts.jsx";
import Contact from "./Pages/Contact.jsx";
import MheProdSec from "./components/MheProdSec.jsx";
import MheProducts from "./Pages/MheProducts.jsx";
import InfraProducts from "./Pages/InfraProducts.jsx";
import ProdSec from "./components/ProdSec.jsx";

const allRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/home",
        element: <Hero />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/products",
        element: <MheProducts />,
      },
      {
        path: "/products/:slug",
        element: <MheProducts />,
      },
      {
        path: "/infraproducts",
        element: <InfraProducts />,
      },
      {
        path: "/infraproducts/:slug",
        element: <InfraProducts />,
      },
      {
        path: "/prodinfo",
        element: <ProdSec />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={allRoutes} />
  </StrictMode>,
);
