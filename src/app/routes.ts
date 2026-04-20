import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { LettersPage } from "./components/LettersPage";
import { LampsPage } from "./components/LampsPage";
import { PlantsPage } from "./components/PlantsPage";
import { ShopPage } from "./components/ShopPage";
import { AboutPage } from "./components/AboutPage";
import { NewArrivalsPage } from "./components/NewArrivalsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "letters", Component: LettersPage },
      { path: "lamps", Component: LampsPage },
      { path: "plants", Component: PlantsPage },
      { path: "shop", Component: ShopPage },
      { path: "about", Component: AboutPage },
      { path: "new-arrivals", Component: NewArrivalsPage },
    ],
  },
]);