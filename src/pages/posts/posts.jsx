import { useEffect, useState } from "react";
import { PostList } from "../../components/posts/postList";
import { Link } from "react-router";

export const Posts = () => {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
      res
        .json()
        .then((data) => {
          setPosts(data);
          setLoading(false);
          setError(null);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        }),
    );
  }, []);
  return (
    <>
      <div className="container mt-5">
        <Link className="btn btn-dark mb-3" to="/posts/create">
          Create Post
        </Link>
        <div className="row g-3">
          {error && <div>{error}</div>}
          {loading && <div className="spinner-border"></div>}
          {posts && <PostList posts={posts} />}
        </div>
      </div>
    </>
  );
};
