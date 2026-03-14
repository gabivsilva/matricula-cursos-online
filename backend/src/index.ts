import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

/* LIBERAR CORS PARA QUALQUER FRONTEND */
app.use(cors());
app.use(express.json());

interface Curso {
  id: number;
  nome: string;
  descricao: string;
}

interface Matricula {
  nome: string;
  email: string;
  cursoId: number;
}

const cursos: Curso[] = [
  {
    id: 1,
    nome: "Introdução ao Vue.js",
    descricao: "Aprenda a criar interfaces interativas com Vue."
  },
  {
    id: 2,
    nome: "Backend com Node.js",
    descricao: "Aprenda a criar APIs com Node e Express."
  },
  {
    id: 3,
    nome: "Full Stack Vue + Node",
    descricao: "Construa aplicações completas."
  },
  {
    id: 4,
    nome: "UI Responsiva",
    descricao: "Design moderno com Tailwind."
  }
];

const matriculas: Matricula[] = [];

/* ROTA PARA LISTAR CURSOS */
app.get("/cursos", (req, res) => {
  res.json(cursos);
});

/* ROTA PARA MATRÍCULA */
app.post("/matricula", (req, res) => {
  const { nome, email, cursoId } = req.body;

  if (!nome || !email || !cursoId) {
    return res.status(400).json({
      error: "Todos os campos são obrigatórios"
    });
  }

  const novaMatricula: Matricula = { nome, email, cursoId };

  matriculas.push(novaMatricula);

  res.status(201).json({
    message: "Matrícula realizada com sucesso!"
  });
});

/* INICIAR SERVIDOR */
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});