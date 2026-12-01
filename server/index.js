// SementeDoBem · server/index.js
import "dotenv/config";
import express from "express";
import pool from "./db.js";

const app = express();
app.use(express.json());

// Rota de saúde (testa se API + banco estão ok)
app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS ok");
    res.json({
      status: "ok",
      app: "SementeDoBem",
      banco: "conectado",
      hora: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: "erro", mensagem: err.message });
  }
});

// ===== ROTAS CRUD (vamos preencher na Fase 3) =====
// GET /api/doadores
app.get("/api/doadores", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM doador ORDER BY id_doador");
  res.json(rows);
});

// GET /api/especies
app.get("/api/especies", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM especie ORDER BY id_especie");
  res.json(rows);
});

// GET /api/sementes
app.get("/api/sementes", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT s.*, e.nome AS especie FROM semente s JOIN especie e ON s.id_especie = e.id_especie ORDER BY s.id_semente",
  );
  res.json(rows);
});

// GET /api/doacoes
app.get("/api/doacoes", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT d.*, do.nome AS doador FROM doacao d JOIN doador do ON d.id_doador = do.id_doador ORDER BY d.id_doacao DESC",
  );
  res.json(rows);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🌱 API SementeDoBem rodando em http://localhost:${PORT}`);
});
