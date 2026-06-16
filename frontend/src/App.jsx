import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddTask from "./components/AddTask";
import List from "./components/List";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
import UpdateTask from "./components/UpdateTask";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Protected from "./components/Protected";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  // Check karne ke liye ki user logged in hai ya nahi (UX optimize karne ke liye)
  const isAuthenticated = localStorage.getItem("Signup");

  return (
    <div
      className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white 
      transition-colors duration-300 flex flex-col justify-between"
    >
      {/* Main Content Wrapper taaki Footer hamesha screen ke bottom par rahe */}
      <div className="flex-grow">
        <Navbar theme={theme} setTheme={setTheme} />

        <Routes>
          {/* Default Route */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/link" />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Public Routes (Agar user logged in hai, to login/signup par na jaa paye) */}
          <Route
            path="/signup"
            element={isAuthenticated ? <Navigate to="/link" /> : <SignUp />}
          />
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/link" /> : <Login />}
          />

          {/* Protected Routes */}
          <Route
            path="/link"
            element={
              <Protected>
                <List />
              </Protected>
            }
          />

          <Route
            path="/add"
            element={
              <Protected>
                <AddTask />
              </Protected>
            }
          />

          <Route
            path="/update/:id"
            element={
              <Protected>
                <UpdateTask />
              </Protected>
            }
          />

          {/* Invalid Route */}
          <Route
            path="*"
            element={
              isAuthenticated ? (
                <Navigate to="/link" />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
