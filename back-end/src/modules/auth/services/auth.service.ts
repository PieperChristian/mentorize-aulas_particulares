import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { env } from "../../../config/env.js";
import { prisma } from "../../../lib/prisma.js";
import type { LoginInput, RegisterInput } from "../../../../../shared/schemas/auth.schema.js";

export class AuthService {
  async register(data: RegisterInput) {
    const userExists = await prisma.usuario.findUnique({
      where: { email: data.email }
    });

    if (userExists) {
      throw { status: 409, message: "E-mail já está em uso" };
    }

    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(data.senha, salt);

    const user = await prisma.usuario.create({
      data: {
        nome: data.nome,
        email: data.email,
        senhaHash,
        tipoUsuario: data.tipoUsuario
      }
    });

    return {
      id: user.id,
      nome: user.nome,
      email: user.email,
      tipoUsuario: user.tipoUsuario
    };
  }

  async login(data: LoginInput) {
    const user = await prisma.usuario.findUnique({
      where: { email: data.email }
    });

    if (!user) {
      throw { status: 401, message: "Credenciais inválidas" };
    }

    const isPasswordValid = await bcrypt.compare(data.senha, user.senhaHash);

    if (!isPasswordValid) {
      throw { status: 401, message: "Credenciais inválidas" };
    }

    const token = jwt.sign(
      { sub: user.id, tipoUsuario: user.tipoUsuario },
      env.JWT_SECRET,
      { expiresIn: data.manterConectado ? "30d" : "1d" }
    );

    return {
      token,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        tipoUsuario: user.tipoUsuario
      }
    };
  }
}
