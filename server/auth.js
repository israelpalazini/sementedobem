// SementeDoBem · server/auth.js
import jwt from "jsonwebtoken";

const SECRET = "semente-do-bem-secret-key-2026"; // Em produção, isso ficaria no .env

export function autenticar(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1]; // Pega "Bearer <token>"

  if (!token) {
    return res.status(401).json({ erro: "Token não fornecido" });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.usuario = decoded; // Salva os dados do usuário na requisição
    next(); // Deixa passar para a rota
  } catch (err) {
    return res.status(403).json({ erro: "Token inválido ou expirado" });
  }
}
