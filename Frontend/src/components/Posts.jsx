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

export default Posts;