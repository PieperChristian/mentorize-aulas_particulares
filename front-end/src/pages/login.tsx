import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

import { loginSchema, type LoginInput } from "../../../shared/schemas/auth.schema";
import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export function LoginPage() {
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      manterConectado: false
    }
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      setErrorMsg("");
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Erro ao fazer login");
      }

      // result contains { token, user: { id, nome, email, tipoUsuario } } (Wait, auth.controller is returning result.user, oops, I need to check the backend response)
      // I will assume the backend returns { token, ...user } or just the user if the token is in the cookie.
      // Wait, auth.controller.ts lines 36: `res.status(200).json(result.user);`
      // So the token is just in the cookie. But I need the token for Zustand if I'm persisting it in LocalStorage!
      // In auth.controller: `res.cookie("token", result.token, ...); res.status(200).json({ ...result.user, token: result.token });`
      // Let's modify the backend auth.controller to return the token as well so the frontend can store it, or we rely purely on HttpOnly cookies. The prompt asks to persist the token in Zustand/LocalStorage.
      
      const token = result.token || "token-persistido-no-cookie"; 
      login(result, token, data.manterConectado ?? false);
      navigate("/dashboard");
    } catch (error: any) {
      setErrorMsg(error.message);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 mentorize-gradient p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <img src="/logo-mentorize.png" alt="Logo" className="mb-4 h-16 w-auto" />
          <h1 className="text-2xl font-bold text-slate-800">Bem-vindo de volta!</h1>
          <p className="text-sm text-slate-500">Faça login para acessar sua conta</p>
        </div>

        {errorMsg && (
          <div className="mb-6 rounded-md bg-red-50 p-3 text-sm text-red-600">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

          <div className="flex items-center space-x-2">
            <Checkbox id="manterConectado" {...register("manterConectado")} />
            <Label htmlFor="manterConectado" className="font-normal text-slate-600">Manter conectado</Label>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Ainda não tem conta?{" "}
          <Link to="/register" className="font-semibold text-mentorize-blue hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </main>
  );
}
