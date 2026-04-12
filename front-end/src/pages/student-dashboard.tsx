import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { MessageCircle } from "lucide-react";

import { useAuthStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SolicitacaoAluno {
  id: string;
  aulaId: string;
  mensagem: string | null;
  status: "PENDENTE" | "CONFIRMADO" | "RECUSADO" | "aceita" | "recusada";
  dataHoraSolicitada: string;
  dataHoraCriacao: string;
  respostaProfessor: string | null;
  aula: {
    titulo: string;
    disciplina: {
      nome: string;
    };
    professor: {
      nome: string;
      telefone: string;
    };
  };
}

export function StudentDashboardPage() {
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoAluno[]>([]);
  const [loading, setLoading] = useState(true);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.tipoUsuario !== "aluno") {
      navigate("/");
      return;
    }
    fetchSolicitacoes();
  }, [user, navigate]);

  const fetchSolicitacoes = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/agendamentos/aluno`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSolicitacoes(data);
      }
    } catch (e) {
      toast.error("Erro ao carregar histórico");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getStatusBadge = (status: string) => {
    if (status === "CONFIRMADO" || status === "aceita") return <Badge className="bg-emerald-500 hover:bg-emerald-600">Aceita</Badge>;
    if (status === "RECUSADO" || status === "recusada") return <Badge variant="destructive">Recusada</Badge>;
    return <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-200">Pendente</Badge>;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="flex sticky top-0 z-10 items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
        <div className="flex items-center gap-4">
          <Link to="/">
            <img src="/logo-mentorize.png" alt="Logo Mentorize" className="h-8" />
          </Link>
          <h1 className="hidden text-xl font-bold text-slate-800 sm:block">Painel do Aluno</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-600">Olá, {user?.nome}</span>
          <Button variant="outline" size="sm" asChild>
            <Link to="/perfil">Meu Perfil</Link>
          </Button>
          <Button variant="outline" size="sm" onClick={handleLogout}>Sair</Button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 p-6 lg:p-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Meu Histórico de Aulas</h2>
          <p className="text-slate-500">Acompanhe o status e as respostas dos professores para suas solicitações.</p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Aula / Disciplina</th>
                  <th className="px-6 py-4">Professor</th>
                  <th className="px-6 py-4">Data Solicitada</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Resposta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">Carregando histórico...</td>
                  </tr>
                ) : solicitacoes.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">Você ainda não agendou nenhuma aula.</td>
                  </tr>
                ) : (
                  solicitacoes.map((solicitacao) => (
                    <tr key={solicitacao.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{solicitacao.aula.titulo}</div>
                        <div className="text-xs text-slate-500">{solicitacao.aula.disciplina.nome}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${solicitacao.aula.professor.nome}&backgroundColor=0f172a,334155`} alt="Avatar" className="h-8 w-8 rounded-full" />
                          <div>
                            <div className="font-medium text-slate-900">{solicitacao.aula.professor.nome}</div>
                            <div className="text-xs text-slate-500">{solicitacao.aula.professor.telefone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {format(new Date(solicitacao.dataHoraCriacao), "dd 'de' MMM, yyyy", { locale: ptBR })}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(solicitacao.status)}
                      </td>
                      <td className="px-6 py-4 max-w-[200px]">
                        {solicitacao.respostaProfessor ? (
                          <div className="flex gap-2 items-start text-slate-700 bg-slate-100 p-2 rounded text-xs italic">
                            <MessageCircle className="w-3 h-3 mt-0.5 shrink-0" />
                            <span>{solicitacao.respostaProfessor}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-xs">-</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
