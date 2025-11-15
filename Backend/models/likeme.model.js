import { pool } from "../database/connection.js";

// Obtener todos los posts
const findAll = async () => {
    const { rows } = await pool.query("SELECT * FROM posts");
    return rows;
};


// Obtener posts por ID
const findById = async (id) => {
    const query = "SELECT * FROM posts WHERE id = $1";
    const { rows } = await pool.query(query, [id]);
    return rows[0];
};


// Crear un nuevo posts
export const crear = async (titulo, img, descripcion) => {
  const query = "    INSERT INTO posts (titulo, img, descripcion, likes)    VALUES ($1, $2, $3, 0)    RETURNING *;  ";
  const values = [titulo, img, descripcion];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

// Eliminar un por ID
const remove = async (id) => {
    const query = "DELETE FROM posts WHERE id = $1 RETURNING *";
    const { rows } = await pool.query(query, [id]);
    return rows[0];
};


// Actualiza el contador de likes por id
const updateLike = async (id) => {
    const query = `
    UPDATE posts
    SET likes = likes + 1
    WHERE id = $1
    RETURNING *;
  `;

    const { rows } = await pool.query(query, [id]);
    return rows[0];
};



// Exportar las funciones del modelo
export const LikemeModel = {
  findAll,
  findById,
  remove,
  updateLike,
};

