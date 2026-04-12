import { useEffect, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { toast } from "sonner";
import { Check, X, MessageSquare, Clock } from "lucide-react";

import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Solicitacao {
  id: string;
  alunoId: string;
  aulaId: string;
  mensagem: string;
  status: "pendente" | "aceita" | "recusada";
  dataHoraSolicitada: string;
  dataHoraCriacao: string;
  respostaProfessor?: string;
  aluno: {
    nome: string;
    email: string;
    telefone: string | null;
  };
  aula: {
    titulo: string;
    disciplina: { nome: string };
  };
}

export function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedDialog, setSelectedDialog] = useState<{ isOpen: boolean; solicitacao: Solicitacao | null; type: "aceitar" | "recusar" }>({
    isOpen: false,
    solicitacao: null,
    type: "aceitar",
  });
  const [respostaText, setRespostaText] = useState("");
  const [processing, setProcessing] = useState(false);

  const fetchSolicitacoes = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/agendamentos/professor`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSolicitacoes(data);
      }
    } catch (e) {
      toast.error("Erro ao carregar solicitações");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.tipoUsuario === "professor") {
      fetchSolicitacoes();
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleAction = async () => {
    if (!selectedDialog.solicitacao) return;
    
    setProcessing(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/agendamentos/${selectedDialog.solicitacao.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          status: selectedDialog.type === "aceitar" ? "CONFIRMADO" : "RECUSADO",
          resposta_professor: respostaText || undefined
        })
      });

      if (!res.ok) throw new Error("Falha ao atualizar status");

      toast.success(selectedDialog.type === "aceitar" ? "Aula Confirmada!" : "Aula Recusada", {
        description: `O aluno ${selectedDialog.solicitacao.aluno.nome} será notificado.`
      });

      setSelectedDialog({ ...selectedDialog, isOpen: false });
      setRespostaText("");
      fetchSolicitacoes(); // Refresh list
    } catch (err) {
      toast.error("Erro", { description: "Não foi possível atualizar a solicitação." });
    } finally {
      setProcessing(false);
    }
  };

  if (user?.tipoUsuario !== "professor") {
    // Redireciona alunos para home ou exibe aviso
    return <Navigate to="/" />;
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "aceita":
        return <Badge variant="success">Confirmado</Badge>;
      case "recusada":
        return <Badge variant="destructive">Recusado</Badge>;
      default:
        return <Badge variant="warning">Pendente</Badge>;
    }
  };

  const seedBasedAvatar = (nome: string) => {
    return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(nome)}&backgroundColor=0e172c,0ea5e9&textColor=ffffff`;
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <img src="/logo-mentorize.png" alt="Logo" className="h-8" />
          <h1 className="text-xl font-bold text-slate-800 hidden sm:block">Painel do Professor</h1>
        </div>
        <div className="flex items-center gap-4">
           <span className="text-sm font-medium text-slate-600">Olá, {user?.nome}</span>
           <Button variant="outline" size="sm" asChild>
             <Link to="/perfil">Meu Perfil</Link>
           </Button>
           <Button variant="outline" size="sm" onClick={handleLogout}>Sair</Button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl p-6 lg:p-8 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Gestão de Propostas</h2>
          <p className="text-slate-500">Acompanhe as solicitações de alunos e gerencie sua agenda.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">Aluno</th>
                  <th className="px-6 py-4">Aula Solicitada</th>
                  <th className="px-6 py-4 max-w-[200px]">Mensagem do Aluno</th>
                  <th className="px-6 py-4 max-w-[200px]">Sua Resposta</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading && <tr><td colSpan={6} className="text-center py-8 text-slate-400">Carregando...</td></tr>}
                {!loading && solicitacoes.length === 0 && (
                  <tr><td colSpan={6} className="text-center py-12 text-slate-500">Nenhuma solicitação recebida ainda.</td></tr>
                )}
                {!loading && solicitacoes.map((sol) => (
                  <tr key={sol.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={seedBasedAvatar(sol.aluno.nome)} alt={sol.aluno.nome} className="h-10 w-10 rounded-full border border-slate-200" />
                        <div>
                          <p className="font-semibold text-slate-900">{sol.aluno.nome}</p>
                          <p className="text-xs text-slate-500">{new Date(sol.dataHoraCriacao).toLocaleDateString("pt-BR")}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{sol.aula.disciplina.nome}</p>
                      <p className="text-slate-500 truncate w-40" title={sol.aula.titulo}>{sol.aula.titulo}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex bg-slate-50 rounded-md p-2.5 items-start gap-2 border border-slate-100 text-xs text-slate-600 line-clamp-3" title={sol.mensagem}>
                        <MessageSquare className="h-3 w-3 shrink-0 mt-0.5 text-slate-400" />
                        <span>{sol.mensagem}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       {sol.respostaProfessor ? (
                         <div className="flex bg-blue-50 rounded-md p-2.5 items-start gap-2 border border-blue-100 text-xs text-blue-700 line-clamp-3" title={sol.respostaProfessor}>
                            <Check className="h-3 w-3 shrink-0 mt-0.5" />
                            <span>{sol.respostaProfessor}</span>
                         </div>
                       ) : (
                         <span className="text-slate-400 italic font-mono text-xs">Sem resposta...</span>
                       )}
                    </td>
                    <td className="px-6 py-4 text-center align-middle">
                      {getStatusBadge(sol.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {sol.status === "pendente" ? (
                          <>
                            <Button 
                              size="sm" 
                              className="bg-mentorize-turquoise hover:bg-teal-500 text-white h-8 w-8 p-0"
                              onClick={() => {
                                setRespostaText("");
                                setSelectedDialog({ isOpen: true, solicitacao: sol, type: "aceitar" });
                              }}
                              title="Aceitar"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              className="bg-red-500 hover:bg-red-600 text-white h-8 w-8 p-0"
                              onClick={() => {
                                setRespostaText("");
                                setSelectedDialog({ isOpen: true, solicitacao: sol, type: "recusar" });
                              }}
                              title="Recusar"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </>
                        ) : (
                          <span className="text-xs text-slate-400 uppercase font-medium tracking-wider">Resolvido</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Dialog open={selectedDialog.isOpen} onOpenChange={(open) => setSelectedDialog({ ...selectedDialog, isOpen: open })}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {selectedDialog.type === "aceitar" ? "Confirmar Aula" : "Recusar Solicitação"}
            </DialogTitle>
            <DialogDescription>
              Escreva uma resposta para o aluno <strong>{selectedDialog.solicitacao?.aluno.nome}</strong>. 
              {selectedDialog.type === "aceitar" ? " Você pode enviar um link de reunião ou combinar o local da aula." : " Informe um motivo ou sugira um novo horário."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <textarea
              className="resize-none flex w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mentorize-blue focus-visible:ring-offset-2"
              placeholder="Digite sua resposta aqui..."
              rows={4}
              value={respostaText}
              onChange={(e) => setRespostaText(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedDialog({ ...selectedDialog, isOpen: false })} disabled={processing}>
              Cancelar
            </Button>
            <Button 
              className={selectedDialog.type === "aceitar" ? "bg-mentorize-turquoise hover:bg-teal-500 text-white" : "bg-red-500 hover:bg-red-600 text-white"} 
              onClick={handleAction}
              disabled={processing}
            >
              {processing ? "Enviando..." : (selectedDialog.type === "aceitar" ? "Confirmar Aula" : "Recusar Solicitação")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
