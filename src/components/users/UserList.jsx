import { Link } from "react-router";

export const UserList = ({ users }) => {
  return (
    <>
      {users.map((user) => (
        <div key={user.id} className="card col-md-4">
          <Link to={`/users/${user.id}`} className="card-header fw-bold">
            {user.name}
          </Link>
          <ul className="list-group list-group-flush d-flex">
            <li className="list-group-item">userName: {user.username}</li>
            <li className="list-group-item">Email: {user.email}</li>
            <li className="list-group-item">phone: {user.phone}</li>
          </ul>
        </div>
      ))}
    </>
  );
};
