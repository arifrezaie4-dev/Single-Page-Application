import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { EditFromPost } from "../../components/posts/EditFromPost";

export const EditPost = () => {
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
  }, [id]);
  return (
    <>
      {error && <div>{error}</div>}
      {loading && <div className="spinner-border"></div>}
      {post && <EditFromPost post={post} />}
    </>
  );
};
