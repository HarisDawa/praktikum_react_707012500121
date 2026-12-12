
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-50">
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 px-4 lg:px-6 py-3 dark:border-gray-700">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Blog
              <span className="text-primary-600">NestJS</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {token ? (
              <>
                <span className="hidden md:inline text-sm text-gray-600 dark:text-gray-300">
                  Halo, {user?.name || "Pengguna"}
                </span>

                <Link
                  to="/posts/new"
                  className="text-white bg-primary-700 hover:bg-primary-800 font-medium rounded-lg text-sm px-4 py-2"
                >
                  Tulis Artikel
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-gray-700 dark:text-white border border-gray-300 rounded-lg px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-800 dark:text-white text-sm px-3 py-2"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="text-white bg-primary-700 hover:bg-primary-800 rounded-lg text-sm px-4 py-2"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
