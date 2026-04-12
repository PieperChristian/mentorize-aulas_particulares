import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";

import { AppErrorBoundary } from "./components/layout/error-boundary";
import { appRouter } from "./routes/router";
import { useAuthStore } from "./lib/store";

export function App() {
  const hydrate = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <AppErrorBoundary>
      <RouterProvider router={appRouter} />
    </AppErrorBoundary>
  );
}
