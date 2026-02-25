import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import { Header } from "./components/Header";
import { UserRouter } from "./components/users/UserRouter";
import { PostRouter } from "./components/posts/PostRouter";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts/*" element={<PostRouter />} />
          <Route path="/users/*" element={<UserRouter />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
