import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ProfilePage() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!telefone && !senha) {
      toast("Nada para atualizar");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: any = {};
      if (telefone) payload.telefone = telefone;
      if (senha) payload.senha = senha;

      const res = await fetch(`${import.meta.env.VITE_API_URL}/usuarios/perfil`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Falha ao atualizar perfil");
      }

      const updatedUser = await res.json();
      if (token && user) {
        login(updatedUser, token, true); // Keep token, update user object
      }

      toast.success("Perfil atualizado com sucesso!");
      setTelefone("");
      setSenha("");
    } catch (e: any) {
      toast.error(e.message || "Erro desconhecido");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="flex sticky top-0 z-10 items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
        <div className="flex items-center gap-4">
          <Link to="/">
            <img src="/logo-mentorize.png" alt="Logo Mentorize" className="h-8" />
          </Link>
          <h1 className="hidden text-xl font-bold text-slate-800 sm:block">Meu Perfil</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-600">Olá, {user?.nome}</span>
          <Button variant="outline" size="sm" asChild>
            <Link to={user?.tipoUsuario === "professor" ? "/dashboard" : "/dashboard/aluno"}>Dashboard</Link>
          </Button>
          <Button variant="outline" size="sm" onClick={handleLogout}>Sair</Button>
        </div>
      </header>

      <div className="mx-auto max-w-xl space-y-6 p-6 lg:p-8">
        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">Editar Perfil</h2>

          <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-6">
            <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.nome}&backgroundColor=0f172a`} alt="Avatar" className="h-16 w-16 rounded-full" />
            <div>
              <div className="font-bold text-slate-900">{user?.nome}</div>
              <div className="text-sm text-slate-500">{user?.email}</div>
              <div className="mt-1 inline-block rounded bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700 capitalize">
                {user?.tipoUsuario}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Novo Telefone</label>
              <Input
                placeholder="Ex: 11999999999"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
              />
              <p className="mt-1 text-xs text-slate-500">Deixe em branco para não alterar</p>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Nova Senha</label>
              <Input
                type="password"
                placeholder="Min. 6 caracteres"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                minLength={6}
              />
              <p className="mt-1 text-xs text-slate-500">Deixe em branco para não alterar</p>
            </div>

            <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" disabled={isSubmitting}>
              {isSubmitting ? "Salvando..." : "Salvar Alterações"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
