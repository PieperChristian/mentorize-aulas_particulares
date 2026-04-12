import { Link } from "react-router-dom";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

export function Header() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <header className="flex sticky top-0 z-10 items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
      <div className="flex items-center gap-4">
        <Link to="/">
          <img src="/logo-mentorize.png" alt="Logo Mentorize" className="h-8" />
        </Link>
        <span className="hidden text-xl font-bold text-slate-800 sm:block flex-1 border-l-2 pl-4 ml-2 border-slate-200">
          Aulas Particulares
        </span>
      </div>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm font-medium text-slate-600">Olá, {user.nome.split(" ")[0]}</span>
            <Button variant="outline" size="sm" asChild>
              <Link to={user.tipoUsuario === "professor" ? "/dashboard" : "/dashboard/aluno"}>Dashboard</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/perfil">Perfil</Link>
            </Button>
            <Button variant="outline" size="sm" className="text-slate-600 hover:text-red-600" onClick={() => logout()}>Sair</Button>
          </>
        ) : (
          <Button asChild className="bg-slate-900 text-white hover:bg-slate-800">
            <Link to="/login">Entrar</Link>
          </Button>
        )}
      </div>
    </header>
  );
}
