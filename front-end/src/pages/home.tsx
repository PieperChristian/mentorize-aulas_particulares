import { Button } from "@/components/ui/button";

export function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mentorize-gradient px-6 py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6">
          <img src="/logo-mentorize.png" alt="Logo Mentorize" className="h-20 w-auto" />
          <h1 className="text-4xl font-bold">Mentorize - Sprint 0 concluída</h1>
          <p className="max-w-2xl text-lg text-white/90">
            Base full stack criada com React 19 + Vite no front e Node.js + Express + Prisma no back.
          </p>
          <div className="flex gap-3">
            <Button>Iniciar Sprint 1 (Auth)</Button>
            <Button variant="highlight">Ver documentação</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
