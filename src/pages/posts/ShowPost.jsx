import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { DeletePost } from "./Delete";

export const ShowPost = () => {
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then((res) =>
      res
        .json()
        .then((data) => {
          setPost(data);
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
        <div className="row g-3">
          {error && <div>{error}</div>}
          {loading && <div className="spinner-border"></div>}
          {post && (
            <div key={post.id} className="card col-md-4">
              <div className="card-header fw-bold">{post.title}</div>
              <div className="card-body">{post.body}</div>
              <div>
                <DeletePost id={post.id} />
                <Link
                  to={`/posts/edit/${id}`}
                  className="btn btn-primary btn-sm"
                >
                  Edit Post
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
