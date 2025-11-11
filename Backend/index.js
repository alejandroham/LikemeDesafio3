import express from "express";
import { writeFile, readFile } from "node:fs/promises";
import bodyParser from "body-parser";
import { nanoid } from "nanoid";
import cors from "cors";
import "dotenv/config";
import { LikemeModel } from "./models/likeme.model.js"; // 🔹 Importa correctamente tu modelo
import {crear} from "./models/likeme.model.js";


const app = express();


// Middleware para parsear el cuerpo de las peticiones
app.use(bodyParser.json());

// <--- Habilitamos CORS
app.use(cors());

// GET / llamar todos
app.get("/", async (req, res) => {
  try {
    const posts = await LikemeModel.findAll();
    return res.json(posts);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// GET /posts/:id
app.get("/posts/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const posts = await LikemeModel.findById(id);
    if (!posts) {
      res.status(404).json({ message: "Posts No Encontrado" });
    }
    res.json(posts);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error Interno del Servidor" });
  }
});

// Crear post
app.post("/posts", async (req, res) => {
  try {
    const { titulo, img, descripcion } = req.body;
    const nuevoPost = await crear(titulo, img, descripcion); // ← aquí falla
    res.json(nuevoPost);
  } catch (error) {
    console.error("Error al crear post:", error);
    res.status(500).json({ error: "Error al crear post" });
  }
});

// Obtener posts
app.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM post ORDER BY id DESC");
  res.json(rows);
});

// Elimina /posts/:id
app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPost = await LikemeModel.remove(id); // 👈 usa LikemeModel.remove

    if (!deletedPost) {
      return res.status(404).json({ message: "Post no encontrado" });
    }

    res.json({ message: "Post eliminado correctamente", deletedPost });
  } catch (error) {
    console.error("Error al eliminar post:", error);
    res.status(500).json({ error: "Error al eliminar post" });
  }
});

//update
app.put("/posts/:id/like", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPost = await LikemeModel.updateLike(id);

    if (!updatedPost) {
      return res.status(404).json({ message: "Post no encontrado" });
    }

    res.json(updatedPost);
  } catch (error) {
    console.error("Error al actualizar likes:", error);
    res.status(500).json({ error: "Error al actualizar likes" });
  }
});


// Iniciar el servidor
app.listen(5000, () => {
  console.log("Example app listening on port 5000");
});
