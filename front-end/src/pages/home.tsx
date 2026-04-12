import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Star, MessageCircle, Clock } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

interface AulaInfo {
  id: string;
  titulo: string;
  descricao: string;
  precoHora: string;
  duracaoMinutos: number;
  modalidade: string;
  destaque: boolean;
  professor?: {
    nome: string;
    telefone: string;
    destaque: boolean;
  };
  disciplina?: {
    nome: string;
  };
}

export function HomePage() {
  const [aulas, setAulas] = useState<AulaInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showDestaques, setShowDestaques] = useState(false);

  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAulas();
  }, [showDestaques]);

  const fetchAulas = async () => {
    try {
      setLoading(true);
      const url = new URL(`${import.meta.env.VITE_API_URL}/aulas`);
      // Apenas um exemplo de query string. Filtramos destaque no frontend pra simplificar.
      const res = await fetch(url.toString());
      if (res.ok) {
        const data = await res.json();
        setAulas(data);
      }
    } catch (e) {
      toast.error("Erro ao carregar o catálogo de aulas");
    } finally {
      // Pequeno timeout artificial para ver o skeleton bonito
      setTimeout(() => setLoading(false), 800);
    }
  };

  const handleAgendar = async (aula: AulaInfo) => {
    if (!token) {
      toast("Você precisa estar logado", { description: "Faça login para solicitar esta aula." });
      navigate("/login");
      return;
    }

    if (user?.tipoUsuario !== "aluno") {
       toast.error("Acesso restrito", { description: "Apenas alunos podem solicitar aulas." });
       return;
    }

    try {
      const dataHoraSolicitada = new Date();
      dataHoraSolicitada.setDate(dataHoraSolicitada.getDate() + 1); // Mock: agendando pra 'amanhã'
      
      const payload = {
        aulaId: aula.id,
        mensagem: `Olá, tenho interesse em agendar a aula de ${aula.disciplina?.nome || 'Disciplina'}.`,
        dataHoraSolicitada: dataHoraSolicitada.toISOString(),
        modalidade: aula.modalidade
      };

      const res = await fetch(`${import.meta.env.VITE_API_URL}/solicitacoes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Falha ao solicitar");
      }

      toast.success("Aula solicitada com sucesso!", {
        description: `O professor ${aula.professor?.nome || 'Mentor'} foi notificado.`
      });
    } catch (error: any) {
      toast.error("Erro na solicitação", { description: error.message });
    }
  };

  const filteredAulas = aulas
    .filter((a) => (showDestaques ? a.destaque === true : true))
    .filter((a) =>
      search
        ? a.titulo.toLowerCase().includes(search.toLowerCase()) ||
          a.disciplina?.nome?.toLowerCase().includes(search.toLowerCase()) ||
          a.professor?.nome?.toLowerCase().includes(search.toLowerCase())
        : true
    );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans">
      <Header />
      <main className="flex-1">
        <section className="mentorize-gradient py-12 px-6 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <img src="/logo-mentorize.png" alt="Mentorize" className="mb-6 h-20 drop-shadow-xl" />
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Catálogo de Aulas</h1>
          <p className="mt-4 max-w-2xl text-lg opacity-90">Encontre o mentor ideal e turbine seus estudos com aulas práticas e direcionadas.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
            <Input
              placeholder="Buscar por disciplina, título ou professor..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex shrink-0 gap-3">
            <Button variant={showDestaques ? "highlight" : "outline"} onClick={() => setShowDestaques(!showDestaques)}>
              <Star className="mr-2 h-4 w-4" fill={showDestaques ? "currentColor" : "none"} />
              Destaques
            </Button>
            {!user && (
              <Button asChild className="bg-slate-900 text-white hover:bg-slate-800">
                <Link to="/login">Entrar</Link>
              </Button>
            )}
            {user && (
              <div className="flex items-center gap-3">
                <span className="font-semibold text-slate-800">Olá, {user.nome.split(" ")[0]}</span>
                <Button asChild variant="outline" className="text-slate-700">
                  <Link to={user.tipoUsuario === "professor" ? "/dashboard" : "/dashboard/aluno"}>Dashboard</Link>
                </Button>
                <Button variant="outline" onClick={() => useAuthStore.getState().logout()} className="text-slate-600 hover:text-red-600">
                  Sair
                </Button>
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden flex flex-col h-[380px]">
                <Skeleton className="h-2 w-full rounded-none" />
                <CardHeader className="pb-2">
                   <div className="flex justify-between items-start gap-2 mb-2">
                     <Skeleton className="h-4 w-1/3" />
                     <Skeleton className="h-6 w-16" />
                   </div>
                   <Skeleton className="h-6 w-3/4 mb-1" />
                   <Skeleton className="h-4 w-1/2 mt-2" />
                </CardHeader>
                <CardContent className="grow">
                   <Skeleton className="h-16 w-full mb-4" />
                   <Skeleton className="h-4 w-1/3" />
                </CardContent>
                <CardFooter className="p-4 border-t border-slate-100">
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : filteredAulas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-70">
            <Search className="mb-4 h-12 w-12 text-slate-400" />
            <h3 className="text-xl font-medium text-slate-600">Nenhuma aula encontrada para este filtro</h3>
            <p className="text-slate-500">Tente buscar por outras palavras-chave ou remover o filtro de Destaques.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAulas.map((aula) => (
              <Card key={aula.id} className="group relative flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg h-full">
                {aula.destaque && (
                  <div className="absolute -right-2.5 -top-2.5 z-10 rotate-12 rounded-full bg-mentorize-gold p-2 text-white shadow-md">
                    <Star className="h-5 w-5 fill-current" />
                  </div>
                )}
                <div className={cn("h-2 rounded-t-2xl", aula.destaque ? "bg-mentorize-turquoise" : "bg-mentorize-blue")} />
                
                <CardHeader className="grow pb-2">
                  <div className="flex justify-between items-start gap-2">
                    <span className={cn("text-xs font-bold uppercase tracking-wider", aula.destaque ? "text-mentorize-turquoise" : "text-mentorize-blue")}>
                      {aula.disciplina?.nome || "Disciplina"}
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-md">
                      R$ {aula.precoHora}
                    </span>
                  </div>
                  <CardTitle className="text-xl leading-tight line-clamp-2 mt-2">{aula.titulo}</CardTitle>
                  <CardDescription className="text-slate-500 font-medium pt-1">
                    Prof. {aula.professor?.nome || "Professor(a)"}
                  </CardDescription>
                </CardHeader>

                <CardContent className="grow pt-0 pb-4 text-slate-600 flex flex-col justify-end">
                  <p className="line-clamp-3 text-sm mb-4">{aula.descricao}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium mt-auto">
                    <div className="flex items-center gap-1"><Clock className="h-4 w-4" /> {aula.duracaoMinutos} min</div>
                    <div className="flex items-center gap-1 uppercase">{aula.modalidade}</div>
                  </div>
                </CardContent>

                <CardFooter className="pb-4 px-6 border-t border-slate-100 pt-4 mt-auto">
                  <Button 
                    className={cn(
                        "w-full gap-2 transition-transform active:scale-95 font-semibold", 
                        aula.destaque ? "bg-mentorize-turquoise hover:bg-teal-500 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"
                     )} 
                    variant="outline" 
                    onClick={() => handleAgendar(aula)}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Solicitar Aula
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </section>
      </main>
      <Footer />
    </div>
  );
}
