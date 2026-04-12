import { create } from "zustand";

export interface User {
  id: string;
  nome: string;
  email: string;
  tipoUsuario: "aluno" | "professor" | "admin";
}

interface AuthState {
  user: User | null;
  token: string | null;
  login: (user: User, token: string, manterConectado: boolean) => void;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: (user, token, manterConectado) => {
    set({ user, token });
    if (manterConectado) {
      localStorage.setItem("clienteKey", user.id);
      localStorage.setItem("mentorize_token", token);
      localStorage.setItem("mentorize_user", JSON.stringify(user));
    } else {
      sessionStorage.setItem("mentorize_token", token);
      sessionStorage.setItem("mentorize_user", JSON.stringify(user));
    }
  },
  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem("clienteKey");
    localStorage.removeItem("mentorize_token");
    localStorage.removeItem("mentorize_user");
    sessionStorage.removeItem("mentorize_token");
    sessionStorage.removeItem("mentorize_user");
  },
  hydrate: () => {
    const token = localStorage.getItem("mentorize_token") || sessionStorage.getItem("mentorize_token");
    const userStr = localStorage.getItem("mentorize_user") || sessionStorage.getItem("mentorize_user");
    if (token && userStr) {
      set({ token, user: JSON.parse(userStr) });
    }
  }
}));
