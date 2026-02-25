import { useEffect, useState } from "react";
import { UserList } from "../../components/users/UserList";

export const Users = () => {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
      res
        .json()
        .then((data) => {
          setUsers(data);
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
          {users && <UserList users={users} />}
        </div>
      </div>
    </>
  );
};
