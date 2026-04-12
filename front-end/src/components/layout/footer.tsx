import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-slate-950 px-8 py-12 text-slate-400 mt-auto">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <img src="/logo-mentorize.png" alt="Logo Mentorize" className="h-8 brightness-0 invert" />
          <span className="text-sm font-semibold tracking-wide text-slate-100">Mentorize</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <Link to="/" className="transition hover:text-slate-200">Catálogo de Aulas</Link>
          <Link to="/login" className="transition hover:text-slate-200">Área do Aluno</Link>
          <Link to="/login" className="transition hover:text-slate-200">Área do Professor</Link>
        </div>
      </div>
      <div className="mt-8 border-t border-slate-800 pt-8 text-center text-xs opacity-75">
        &copy; {new Date().getFullYear()} Mentorize - Aulas Particulares. Todos os direitos reservados.
      </div>
    </footer>
  );
}
