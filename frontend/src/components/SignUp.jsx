import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSignUp = async () => {
    try {
      const response = await fetch("http://localhost:3200/signup", {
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

        alert("Signup successful");

        navigate("/link");
      } else {
        alert(result.message);
      }
    } catch (err) {
      console.log("Signup error:", err);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-3">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-5 text-center text-gray-800 dark:text-white">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white rounded-lg p-3 w-full mb-4"
          onChange={(e) => setUserData({ ...userData, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Enter your email"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white rounded-lg p-3 w-full mb-4"
          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Enter password"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white rounded-lg p-3 w-full mb-4"
          onChange={(e) =>
            setUserData({ ...userData, password: e.target.value })
          }
        />

        <button
          onClick={handleSignUp}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg"
        >
          Sign Up
        </button>

        <p className="text-center text-sm mt-4 text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
