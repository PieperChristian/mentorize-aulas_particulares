import { createBrowserRouter } from "react-router-dom";

import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path: "*",
    element: <NotFoundPage />
  }
]);
