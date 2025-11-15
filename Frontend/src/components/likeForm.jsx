import { useState } from "react";


// eslint-disable-next-line react/prop-types
const LikeMeForm = ({ addForm }) => {  
  // Declaramos un estado por cada input
  const [titulo, setTitulo] = useState("");
  const [img, setImg] = useState("");
  const [comentarios, setComentarios] = useState("");

  // Manejo del submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación básica
    if (!titulo.trim() || !img.trim() || !comentarios.trim()) return;

    // Llama al método que viene desde el padre (App.jsx)
    await addForm(titulo, img, comentarios);

    // Limpia el formulario
    setTitulo("");
    setImg("");
    setComentarios("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <h2>Agregar post</h2>

      <label>Título</label>
      <input
        type="text"
        className="form-control"
        placeholder=""
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />

      <label>URL de la imagen</label>
      <input
        type="text"
        className="form-control"
        placeholder="https://..."
        value={img}
        onChange={(e) => setImg(e.target.value)}
        required
      />

      <label>Descripción</label>
      <textarea
        type="text"
        className="form-control"
        placeholder="Usa Hastags o Frase Favorita"
        value={comentarios}
        onChange={(e) => setComentarios(e.target.value)}
        required
      />

      <button className="btn btn-primary" type="submit">
        Agregar
      </button>
    </form>
  );
};

export default LikeMeForm;

