import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

export function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl space-y-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <Button variant="outline" onClick={handleLogout}>Sair</Button>
        </div>
        <p className="text-slate-600">Bem-vindo, <strong>{user?.nome}</strong>!</p>
        <div className="rounded-lg bg-slate-100 p-4">
          <p className="text-sm text-slate-500">Tipo de Conta: <span className="font-semibold text-mentorize-blue capitalize">{user?.tipoUsuario}</span></p>
        </div>
      </div>
    </main>
  );
}
