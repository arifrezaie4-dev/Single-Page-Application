import { useState } from "react";
import Swal from "sweetalert2";

export const DeletePost = ({ id }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handleClick = () => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setError(null);
        Swal.fire({
          title: "Done!",
          text: "the Post deleted successfully!",
          icon: "error",
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <>
      <button className="btn btn-danger btn-sm me-2" onClick={handleClick}>
        {loading && (
          <div className="spinner-border spinner-border-sm ml-10"></div>
        )}
        Delete
      </button>
      {error && <div className="text-danger">{error}</div>}
    </>
  );
};
