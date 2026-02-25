import { Route, Routes, useParams } from "react-router";
import { Posts } from "../../pages/posts/posts";
import { CreatePost } from "../../pages/posts/CretePosts";
import { ShowPost } from "../../pages/posts/ShowPost";
import { EditPost } from "../../pages/posts/EditPost";

export const PostRouter = () => {
  const { id } = useParams();

  return (
    <>
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/:id" element={<ShowPost />} />
        <Route path={`/edit/:${id}`} element={<EditPost />} />
      </Routes>
    </>
  );
};
