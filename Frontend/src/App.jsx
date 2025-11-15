import { useEffect, useState } from "react";
import LikeMeForm from "./components/LikeForm";
import Posts from "./components/Posts";
import "./App.css";

const App = () => {
  const [posts, setPosts] = useState([]);

  // 🔹 Obtener posts desde el backend
  const getPosts = async () => {
    try {
      const response = await fetch("http://localhost:5000");
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Error al obtener los posts:", error);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  //Agregar nuevo post
 const addForm = async (titulo, img, descripcion) => {
  try {
    const res = await fetch("http://localhost:5000/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ titulo, img, descripcion }),
    });

    const data = await res.json();
    console.log("✅ Post creado:", data);

    // 🔄 **AQUÍ está la magia: refrescar la pantalla**
    await getPosts();

  } catch (error) {
    console.error("❌ Error al crear post:", error);
  }
};

  //Eliminar post
  const deletePost = async (id) => {
    try {
      await fetch(`http://localhost:5000/posts/${id}`, { method: "DELETE" });
      getPosts();
    } catch (error) {
      console.error("Error al eliminar post:", error);
    }
  };

  // Dar like a un post
const addLike = async (id) => {
  try {
    const res = await fetch(`http://localhost:5000/posts/${id}/like`, {
      method: "PUT", // o "PATCH" según tu backend
    });

    const data = await res.json();

    // Actualizamos el estado local para reflejar el nuevo like
    setPosts((prev) =>
      prev.map((post) => (post.id === id ? data : post))
    );
  } catch (error) {
    console.error("Error al dar like:", error);
  }
};

  return (
  <div className="App">
    <h1 className="mb-5 text-center">📸 Like Me 📸</h1>

    <div className="container">
      <div className="row align-items-start">
        {/* COLUMNA IZQUIERDA: FORM */}
        <div className="col-md-4">
          <LikeMeForm addForm={addForm} />
        </div>

        {/* COLUMNA DERECHA: POSTS */}
        <div className="col-md-8">
          <div className="posts-grid">
            <Posts posts={posts} addLike={addLike} deletePost={deletePost} />
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default App;
