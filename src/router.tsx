import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { SearchPage } from "./pages/SearchPage";
import { DetailsPage } from "./pages/DetailsPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { RouteErrorBoundary } from "./components";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        element: <SearchPage />,
      },
      {
        path: "show/:id",
        element: <DetailsPage />,
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
    ],
  },
]);
