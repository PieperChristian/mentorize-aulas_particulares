import { RouterProvider } from "react-router-dom";

import { AppErrorBoundary } from "./components/layout/error-boundary";
import { appRouter } from "./routes/router";

export function App() {
  return (
    <AppErrorBoundary>
      <RouterProvider router={appRouter} />
    </AppErrorBoundary>
  );
}
