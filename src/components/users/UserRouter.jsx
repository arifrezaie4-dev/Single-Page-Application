import { Route, Routes } from "react-router";
import { UserShow } from "../../pages/users/UserShow";
import { Users } from "../../pages/users/Users";

export const UserRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/:id" element={<UserShow />} />
      </Routes>
    </>
  );
};
