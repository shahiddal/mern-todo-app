import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const [login, setLogin] = useState(false);

  const handlelogin = async () => {
    try {
      let response = await fetch("http://localhost:3200/login", {
        method: "POST",
        body: JSON.stringify(userData),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (result.success) {
        document.cookie = `token=${result.token}; path=/; max-age=3600`;
        localStorage.setItem("Signup", userData.email);
        window.dispatchEvent(new Event("storage")); // Trigger storage event to update login state in Navbar
        navigate("/link");
      } else {
        alert(result.message);
      }
    } catch (err) {
      console.log("login error:", err);
    }
  };
  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-3">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-5 text-center text-gray-800 dark:text-white">
          Login
        </h1>

        {/* Email */}
        <input
          type="email"
          placeholder="Enter your email"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white rounded-lg p-3 w-full mb-4 outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Enter your password"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white rounded-lg p-3 w-full mb-4 outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) =>
            setUserData({ ...userData, password: e.target.value })
          }
        />

        {/* Button */}
        <button
          onClick={handlelogin}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg transition"
        >
          Login
        </button>

        {/* Link */}
        <p className="text-center text-sm mt-4 text-gray-600 dark:text-gray-300">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
