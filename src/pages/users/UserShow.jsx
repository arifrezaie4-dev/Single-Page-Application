import { useEffect, useState } from "react";
import { useParams } from "react-router";

export const UserShow = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then((res) =>
      res
        .json()
        .then((data) => {
          setUser(data);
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
          {user && (
            <div key={user.id} className="card col-md-4">
              <div className="card-header fw-bold">{user.name}</div>
              <ul className="list-group list-group-flush d-flex">
                <li className="list-group-item">userName: {user.username}</li>
                <li className="list-group-item">Email: {user.email}</li>
                <li className="list-group-item">phone: {user.phone}</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
