import express from "express";
import pkg from "pg";
const { Pool } = pkg;
const app = express();

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_lJjXTRKI2VY6@ep-shiny-wave-a8x1sfzs-pooler.eastus2.azure.neon.tech/neondb?sslmode=require&channel_binding=require"
});

app.get("/productos", async (req, res) => {
  const result = await pool.query("SELECT * FROM productos");
  res.json(result.rows);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));

// index.js o script.js
fetch("https://tu-api.vercel.app/usuarios")
  .then(response => {
    if (!response.ok) {
      throw new Error("Error al obtener los datos");
    }
    return response.json(); // convertir a JSON
  })
  .then(data => {
    console.log(data); // aquí tienes los datos de usuarios
    // Si quieres mostrarlos en el HTML:
    const lista = document.getElementById("listaUsuarios");
    data.forEach(usuario => {
      const li = document.createElement("li");
      li.textContent = `${usuario.nombre} - ${usuario.email}`;
      lista.appendChild(li);
    });
  })
  .catch(error => console.error("Error:", error));
