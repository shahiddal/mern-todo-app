import "./App.css";
import { Routes, Route } from "react-router-dom";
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
    const root = window.document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div
      className="min-h-screen bg-white dark:bg-gray-900
     text-black dark:text-white transition-colors duration-300 "
    >
      <Navbar theme={theme} setTheme={setTheme} />

      <Routes>
        <Route
          path="/link"
          element={
            <Protected>
              <list />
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
        <Route path="/update/:id" element={<UpdateTask />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
