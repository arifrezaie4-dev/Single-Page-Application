import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export const EditFromPost = ({ post }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({
        title: title,
        body: body,
        userId: 1,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((res) => res.json())
      .then(() => {
        setLoading(false);
        setError(null);
        Swal.fire({
          title: "Done",
          text: "post Edited Successfully",
          icon: "success",
          showCloseButton: false,
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
        });
      })
      .catch((err) => {
        setLoading(false);
        setError(err.message);
      });
  };
  useEffect(() => {
    setTitle(post.title);
    setBody(post.body);
  }, [post]);
  return (
    <>
      <div className="col-md-6">
        <h2>Create Post</h2>
        <form action="" onSubmit={(e) => handleSubmit(e)}>
          <div className="mb-3">
            <label htmlFor="" className="form-label">
              Title
            </label>
            <input
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              className="form-control"
            />
            <div className="text-danger form-text">
              {title ? "" : "title is required"}
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="" className="form-label">
              Body
            </label>
            <textarea
              onChange={(e) => setBody(e.target.value)}
              name=""
              className="form-control"
              id=""
            ></textarea>
            <div className="text-danger form-text">
              {body ? "" : "body is required"}
            </div>
          </div>
          <button
            disabled={title === "" || body === ""}
            className="btn btn-dark"
            type="submit"
          >
            Edit
            {loading && (
              <div className="spinner-border spinner-border-sm ms-2"></div>
            )}
          </button>
          {error && <div className="text-danger mt-2 fw-bold">{error}</div>}
        </form>
      </div>
    </>
  );
};
