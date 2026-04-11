import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-6 text-center">
      <img src="/favicon.png" alt="Mentorize" className="h-14 w-14" />
      <h1 className="text-3xl font-bold text-slate-900">Página não encontrada</h1>
      <p className="text-slate-600">A rota acessada não existe.</p>
      <Button asChild>
        <Link to="/">Voltar para a página inicial</Link>
      </Button>
    </main>
  );
}
