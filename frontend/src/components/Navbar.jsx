import React, { useState } from "react";
import { Link Navigate } from "react-router-dom";

const Navbar = ({ theme, setTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [login, setLogin] = useState(localStorage.getItem("login"));

  function logout() {
    localStorage.removeItem("login");
    // setLogin(false);
    return <Navigate to="/login" replace />;
  }

  return (
    <nav className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">Todo App</h1>

        {/* desktop link */}
        <div className="hidden md:flex items-center gap-6 text-lg font-medium">
          {login ? (
            <>
              <Link to="/link" className="hover:text-blue-600">
                List
              </Link>

              <Link to="/add" className="hover:text-blue-600">
                Add Task
              </Link>

              <Link onClick={logout} className="hover:text-blue-600">
                Logout
              </Link>
            </>
          ) : null}

          {/*  theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 transition"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>

        {/* mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-gray-100 dark:bg-gray-800 px-4 pb-4 flex flex-col gap-3 text-lg font-medium">
          <Link to="/link" onClick={() => setMenuOpen(false)}>
            List
          </Link>
          <Link to="/add" onClick={() => setMenuOpen(false)}>
            Add
          </Link>

          {/*  theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="mt-2 px-3 py-2 rounded bg-gray-200 dark:bg-gray-700"
          >
            {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
