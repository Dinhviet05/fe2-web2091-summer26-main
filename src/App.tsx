import { Toaster } from "react-hot-toast";
import { Link, Route, Routes } from "react-router-dom";
import { useContext } from "react";

import Bai1lap4 from "./lap4/bai1lap4";
import Baitaplap6 from "./lap6/baitaplap6";
import Add from "./lap5/add";

import { UserContext } from "./context/UserContext";
import Login from "./login";

function App() {
  const { user, setUser } = useContext(UserContext);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <nav className="bg-blue-600 text-white shadow">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="#" className="text-xl font-semibold">
            <strong>WEB2091 App</strong>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="#" className="hover:text-gray-200">
              Trang chủ
            </Link>

            <Link to="/" className="hover:text-gray-200">
              Danh sách
            </Link>

            <Link to="/add" className="hover:text-gray-200">
              Thêm mới
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                <span>
                  Xin chào: {user.username}
                </span>

                <button
                  onClick={handleLogout}
                  className="hover:text-gray-200"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <Login />
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto mt-10 px-4">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Chào mừng đến với WEB2091
        </h1>

        <Routes>
          <Route
            path="/"
            element={<Bai1lap4 />}
          />

          <Route
            path="/add"
            element={<Add />}
          />

          <Route
            path="/edit/:id"
            element={<Baitaplap6 />}
          />
        </Routes>
      </div>

      <Toaster />
    </>
  );
}

export default App;