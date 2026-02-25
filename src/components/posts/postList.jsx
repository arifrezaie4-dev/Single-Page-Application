import { Link } from "react-router";

export const PostList = ({ posts }) => {
  return (
    <>
      {posts.map((post) => (
        <div key={post.id} className="card col-md-4">
          <Link to={`/posts/${post.id}`} className="card-header fw-bold">
            {post.title}
          </Link>
          <div className="card-body">{post.body}</div>
        </div>
      ))}
    </>
  );
};
