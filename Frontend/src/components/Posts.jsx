import PropTypes from "prop-types";
import PostCard from "./PostCard";

const Posts = ({ posts, addLike, deletePost }) => {
  return (
    <div className="posts-grid">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          addLike={addLike}
          deletePost={deletePost}
        />
      ))}
    </div>
  );
};

Posts.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      titulo: PropTypes.string.isRequired,
      img: PropTypes.string.isRequired,
      descripcion: PropTypes.string.isRequired,
      likes: PropTypes.number,
    })
  ).isRequired,
  addLike: PropTypes.func.isRequired,
  deletePost: PropTypes.func.isRequired,
};

export default Posts;