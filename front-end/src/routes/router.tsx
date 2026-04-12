import { createBrowserRouter } from "react-router-dom";

import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { LoginPage } from "@/pages/login";
import { RegisterPage } from "@/pages/register";
import { DashboardPage } from "@/pages/dashboard";
import { StudentDashboardPage } from "@/pages/student-dashboard";
import { ProfilePage } from "@/pages/profile";
import { ProtectedRoute } from "@/components/layout/protected-route";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path: "/login",
    element: <LoginPage />
  },
  {
    path: "/register",
    element: <RegisterPage />
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />
      },
      {
        path: "/dashboard/aluno",
        element: <StudentDashboardPage />
      },
      {
        path: "/perfil",
        element: <ProfilePage />
      }
    ]
  },
  {
    path: "*",
    element: <NotFoundPage />
  }
]);
