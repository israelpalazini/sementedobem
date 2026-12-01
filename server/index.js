// SementeDoBem · server/index.js
import "dotenv/config";
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "./db.js";
import { autenticar } from "./auth.js";

const app = express();
app.use(express.json());

const SECRET = "semente-do-bem-secret-key-2026";

// Rota de Login
app.post("/api/login", async (req, res) => {
  const { login, senha } = req.body;

  const [usuarios] = await pool.query("SELECT * FROM usuario WHERE login = ?", [login]);
  const usuario = usuarios[0];

  if (!usuario) {
    return res.status(401).json({ erro: "Usuário ou senha inválidos" });
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha);
  if (!senhaValida) {
    return res.status(401).json({ erro: "Usuário ou senha inválidos" });
  }

  const token = jwt.sign({ id: usuario.id_usuario, login: usuario.login }, SECRET, {
    expiresIn: "8h",
  });

  res.json({ token, usuario: usuario.login });
});

// Rota de saúde (pública)
app.get("/api/health", async (req, res) => {
  res.json({ status: "ok", app: "SementeDoBem", hora: new Date().toISOString() });
});

// ===== ROTAS PROTEGIDAS =====

app.get("/api/doadores", autenticar, async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM doador ORDER BY id_doador");
  res.json(rows);
});

app.get("/api/especies", autenticar, async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM especie ORDER BY id_especie");
  res.json(rows);
});

app.get("/api/sementes", autenticar, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT s.*, e.nome AS especie FROM semente s JOIN especie e ON s.id_especie = e.id_especie ORDER BY s.id_semente",
  );
  res.json(rows);
});

app.get("/api/doacoes", autenticar, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT d.*, do.nome AS doador FROM doacao d JOIN doador do ON d.id_doador = do.id_doador ORDER BY d.id_doacao DESC",
  );
  res.json(rows);
});

// Rota para criar doador (protegida)
app.post("/api/doadores", autenticar, async (req, res) => {
  const { nome, email, telefone } = req.body;
  const [result] = await pool.query("INSERT INTO doador (nome, email, telefone) VALUES (?, ?, ?)", [
    nome,
    email,
    telefone,
  ]);
  res.status(201).json({ id: result.insertId, nome, email, telefone });
}); // ← ESTA LINHA ESTAVA FALTANDO!

// Rota para criar uma nova Doação (com transação)
app.post("/api/doacoes", autenticar, async (req, res) => {
  const { id_doador, data_doacao, observacao, itens } = req.body;

  if (!itens || itens.length === 0) {
    return res.status(400).json({ erro: "A doação deve ter pelo menos um item." });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [result] = await connection.query(
      "INSERT INTO doacao (id_doador, data_doacao, observacao) VALUES (?, ?, ?)",
      [id_doador, data_doacao, observacao],
    );
    const id_doacao = result.insertId;

    for (const item of itens) {
      await connection.query(
        "INSERT INTO doacao_semente (id_doacao, id_semente, quantidade) VALUES (?, ?, ?)",
        [id_doacao, item.id_semente, item.quantidade],
      );
    }

    await connection.commit();
    res.status(201).json({ id: id_doacao, message: "Doação registrada com sucesso" });
  } catch (err) {
    await connection.rollback();
    res.status(500).json({ erro: err.message });
  } finally {
    connection.release();
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🌱 API SementeDoBem rodando em http://localhost:${PORT}`);
});
