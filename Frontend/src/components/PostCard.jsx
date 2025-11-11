import React from "react";

const PostCard = ({ post, addLike, deletePost }) => {
  return (
    <article className="post-card shadow-sm rounded-4 ">
      <div className="post-image-container">
        <img
          src={post.img || "https://via.placeholder.com/400x250?text=Sin+imagen"}
          alt={post.titulo}
          className="post-image"
        />
      </div>

      <div className="post-content p-3">
        <h3 className="fw-bold text-dark">{post.titulo}</h3>
        <p className="text-muted small mb-4">
          {post.descripcion || "Sin descripción disponible."}
        </p>

        <div className="d-flex justify-content-between align-items-center">
          <button
            className="btn btn-outline-primary btn-sl d-flex align-items-center"
            onClick={() => addLike(post.id)}
          >
            <span className="me-1">❤</span> {post.likes ?? 0}
          </button>

          <button
            className="btn btn-sm"
            onClick={() => deletePost(post.id)}
          >
            ❌ 
          </button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
