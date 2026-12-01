// SementeDoBem · server/db.js
// Pool de conexões com o MySQL (MariaDB via XAMPP)
import mysql from "mysql2/promise";
import "dotenv/config";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
});

// Teste rápido de conexão ao iniciar
pool
  .getConnection()
  .then((conn) => {
    console.log("Banco conectado:", process.env.DB_DATABASE);
    conn.release();
  })
  .catch((err) => {
    console.error("Erro ao conectar no banco:", err.message);
  });

export default pool;
