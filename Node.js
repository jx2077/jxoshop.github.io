import express from "express";
import pkg from "pg";
const { Pool } = pkg;

const app = express();

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_lJjXTRKI2VY6@ep-shiny-wave-a8x1sfzs-pooler.eastus2.azure.neon.tech/neondb?sslmode=require&channel_binding=require"
});

app.get("/usuarios", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM usuarios");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Servidor conectado con Neon ✅"));

