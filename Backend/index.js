import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import "dotenv/config";
import { LikemeModel, crear } from "./models/likeme.model.js";

const app = express();

app.use(bodyParser.json());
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
    const nuevoPost = await crear(titulo, img, descripcion);
    res.json(nuevoPost);
  } catch (error) {
    console.error("Error al crear post:", error);
    res.status(500).json({ error: "Error al crear post" });
  }
});

// Elimina /posts/:id
app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPost = await LikemeModel.remove(id);

    if (!deletedPost) {
      return res.status(404).json({ message: "Post no encontrado" });
    }

    res.json({ message: "Post eliminado correctamente", deletedPost });
  } catch (error) {
    console.error("Error al eliminar post:", error);
    res.status(500).json({ error: "Error al eliminar post" });
  }
});

// update like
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

app.listen(5000, () => {
  console.log("Servidor corriendo en puerto 5000");
});
