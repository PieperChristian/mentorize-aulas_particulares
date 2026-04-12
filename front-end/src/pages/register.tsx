import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

import { registerSchema, type RegisterInput } from "../../../shared/schemas/auth.schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterPage() {
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      tipoUsuario: "aluno"
    }
  });

  const onSubmit = async (data: RegisterInput) => {
    try {
      setErrorMsg("");
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Erro ao cadastrar");
      }

      navigate("/login");
    } catch (error: any) {
      setErrorMsg(error.message);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 mentorize-gradient p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-slate-800">Criar uma conta</h1>
          <p className="text-sm text-slate-500">Junte-se ao Mentorize agora</p>
        </div>

        {errorMsg && (
          <div className="mb-6 rounded-md bg-red-50 p-3 text-sm text-red-600">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome Completo</Label>
            <Input id="nome" type="text" placeholder="Seu nome" {...register("nome")} />
            {errors.nome && <p className="text-xs text-red-500">{errors.nome.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" placeholder="seu@email.com" {...register("email")} />
            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="senha">Senha</Label>
            <Input id="senha" type="password" placeholder="••••••••" {...register("senha")} />
            {errors.senha && <p className="text-xs text-red-500">{errors.senha.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipoUsuario">Tipo de Conta</Label>
            <select
              id="tipoUsuario"
              {...register("tipoUsuario")}
              className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-mentorize-blue focus:ring-offset-2"
            >
              <option value="aluno">Aluno</option>
              <option value="professor">Professor</option>
            </select>
            {errors.tipoUsuario && <p className="text-xs text-red-500">{errors.tipoUsuario.message}</p>}
          </div>

          <Button type="submit" className="w-full mt-4" disabled={isSubmitting}>
            {isSubmitting ? "Cadastrando..." : "Cadastrar"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Já possui conta?{" "}
          <Link to="/login" className="font-semibold text-mentorize-blue hover:underline">
            Faça login
          </Link>
        </p>
      </div>
    </main>
  );
}
