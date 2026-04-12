import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  await prisma.usuario.deleteMany();
  await prisma.disciplina.deleteMany();

  const matematica = await prisma.disciplina.create({ data: { nome: "Matemática", descricao: "Aulas de matemática básica e avançada" } });
  const fisica = await prisma.disciplina.create({ data: { nome: "Física", descricao: "Aulas de física clássica e moderna" } });
  const programacao = await prisma.disciplina.create({ data: { nome: "Programação", descricao: "Aulas de desenvolvimento de software" } });

  const salt = await bcrypt.genSalt(10);
  const senhaHash = await bcrypt.hash("senha123", salt);

  const aluno = await prisma.usuario.create({
    data: {
      nome: "Carlos Estudante",
      email: "aluno@mentorize.com",
      senhaHash,
      tipoUsuario: "aluno"
    }
  });

  const prof1 = await prisma.usuario.create({
    data: {
      nome: "Juliana Silva",
      email: "juliana@mentorize.com",
      senhaHash,
      tipoUsuario: "professor",
      telefone: "11999990001",
      destaque: true,
      disciplinasUsuario: {
        create: [{ disciplinaId: matematica.id, nivel: "avancado" }]
      },
      aulas: {
        create: [
          {
            disciplinaId: matematica.id,
            titulo: "Matemática para o ENEM",
            descricao: "Aprenda os macetes que mais caem na prova de matemática do ENEM.",
            precoHora: 80.0,
            duracaoMinutos: 60,
            modalidade: "online",
            destaque: true
          }
        ]
      }
    }
  });

  const prof2 = await prisma.usuario.create({
    data: {
      nome: "Roberto Costa",
      email: "roberto@mentorize.com",
      senhaHash,
      tipoUsuario: "professor",
      telefone: "11999990002",
      destaque: false,
      disciplinasUsuario: {
        create: [{ disciplinaId: fisica.id, nivel: "intermediario" }]
      },
      aulas: {
        create: [
          {
            disciplinaId: fisica.id,
            titulo: "Física Clássica do zero",
            descricao: "Mecânica, termologia e óptica passo a passo.",
            precoHora: 65.0,
            duracaoMinutos: 90,
            modalidade: "presencial",
            destaque: false
          }
        ]
      }
    }
  });

  const prof3 = await prisma.usuario.create({
    data: {
      nome: "Amanda Souza",
      email: "amanda@mentorize.com",
      senhaHash,
      tipoUsuario: "professor",
      telefone: "11999990003",
      destaque: true,
      disciplinasUsuario: {
        create: [{ disciplinaId: programacao.id, nivel: "avancado" }]
      },
      aulas: {
        create: [
          {
            disciplinaId: programacao.id,
            titulo: "Desenvolvimento Web com React e Node",
            descricao: "Crie aplicações full stack completas do zero com React JS e Node.js.",
            precoHora: 120.0,
            duracaoMinutos: 120,
            modalidade: "online",
            destaque: true
          }
        ]
      }
    }
  });

  const prof4 = await prisma.usuario.create({
    data: {
      nome: "Thiago Mendes",
      email: "thiago@mentorize.com",
      senhaHash,
      tipoUsuario: "professor",
      telefone: "11999990004",
      destaque: false,
      disciplinasUsuario: {
        create: [{ disciplinaId: programacao.id, nivel: "iniciante" }, { disciplinaId: matematica.id, nivel: "intermediario" }]
      },
      aulas: {
        create: [
          {
            disciplinaId: matematica.id,
            titulo: "Cálculo I e Geometria Analítica",
            descricao: "Suporte completo para universitários em fase de transição para o ensino superior.",
            precoHora: 100.0,
            duracaoMinutos: 60,
            modalidade: "online"
          },
          {
            disciplinaId: programacao.id,
            titulo: "Lógica de Programação para Iniciantes",
            descricao: "Venha aprender os principais fundamentos de algoritmos e programação de computadores.",
            precoHora: 50.0,
            duracaoMinutos: 60,
            modalidade: "presencial",
            destaque: false
          }
        ]
      }
    }
  });

  const prof5 = await prisma.usuario.create({
    data: {
      nome: "Fernanda Lima",
      email: "fernanda@mentorize.com",
      senhaHash,
      tipoUsuario: "professor",
      telefone: "11999990005",
      destaque: true,
      disciplinasUsuario: {
        create: [{ disciplinaId: fisica.id, nivel: "avancado" }, { disciplinaId: matematica.id, nivel: "avancado" }]
      },
      aulas: {
        create: [
          {
            disciplinaId: fisica.id,
            titulo: "Mentoria Especial em Física Quântica",
            descricao: "Aulas focadas em graduação com resolução de exercícios avançados.",
            precoHora: 150.0,
            duracaoMinutos: 60,
            modalidade: "online",
            destaque: true
          }
        ]
      }
    }
  });

  console.log("Banco de dados populado com 5 professores, 1 aluno e algumas aulas!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
