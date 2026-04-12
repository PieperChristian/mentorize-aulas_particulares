import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";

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
      <Toaster position="top-right" />
      <RouterProvider router={appRouter} />
    </AppErrorBoundary>
  );
}
