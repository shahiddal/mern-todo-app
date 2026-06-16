// import React, { useState, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";

// const Navbar = ({ theme, setTheme }) => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation(); // URL change hone par navbar re-render karne ke liye

//   // Sahi key ("Signup") ka use kiya jo aapne baaki files me rakhi hai
//   const login = localStorage.getItem("Signup");

//   function logout() {
//     // 1. Cookies se token delete karein
//     document.cookie = "token=; path=/; max-age=0;";

//     // 2. LocalStorage se user session remove karein
//     localStorage.removeItem("Signup");

//     // 3. Mobile menu agar khula hai to close karein
//     setMenuOpen(false);

//     // 4. Sahi tarike se login page par redirect karein
//     navigate("/login");
//   }

//   return (
//     <nav className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
//         {/* Logo */}
//         <h1 className="text-xl font-bold tracking-wide">Todo App</h1>

//         {/* Desktop Links */}
//         <div className="hidden md:flex items-center gap-6 text-lg font-medium">
//           {login ? (
//             <>
//               <Link to="/link" className="hover:text-blue-600">
//                 List
//               </Link>

//               <Link to="/add" className="hover:text-blue-600">
//                 Add Task
//               </Link>

//               {/* Link ke bajay button lagana behtar hai logout function ke liye */}
//               <button
//                 onClick={logout}
//                 className="hover:text-blue-600 cursor-pointer bg-transparent border-0 font-medium"
//               >
//                 Logout
//               </button>
//             </>
//           ) : null}

//           {/* Theme Toggle */}
//           <button
//             onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//             className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 transition cursor-pointer"
//           >
//             {theme === "dark" ? "☀️" : "🌙"}
//           </button>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-2xl cursor-pointer"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? "✕" : "☰"}
//         </button>
//       </div>

//       {/* Mobile Dropdown */}
//       {menuOpen && (
//         <div className="md:hidden bg-gray-100 dark:bg-gray-800 px-4 pb-4 flex flex-col gap-3 text-lg font-medium">
//           {login ? (
//             <>
//               <Link
//                 to="/link"
//                 onClick={() => setMenuOpen(false)}
//                 className="hover:text-blue-600"
//               >
//                 List
//               </Link>
//               <Link
//                 to="/add"
//                 onClick={() => setMenuOpen(false)}
//                 className="hover:text-blue-600"
//               >
//                 Add Task
//               </Link>
//               <button
//                 onClick={logout}
//                 className="text-left hover:text-blue-600 cursor-pointer bg-transparent border-0 font-medium text-lg"
//               >
//                 Logout
//               </button>
//             </>
//           ) : null}

//           {/* Theme Toggle for Mobile */}
//           <button
//             onClick={() => {
//               setTheme(theme === "dark" ? "light" : "dark");
//               setMenuOpen(false);
//             }}
//             className="mt-2 px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 cursor-pointer text-left"
//           >
//             {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = ({ theme, setTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // State ko direct localStorage se link kiya taaki change turant reflect ho
  const [login, setLogin] = useState(localStorage.getItem("Signup"));

  // Jab bhi url badle, check karo ki user logged in hai ya nahi
  useEffect(() => {
    setLogin(localStorage.getItem("Signup"));
  }, [location]);

  function logout() {
    // 1. Pehle state ko null karo taaki links turant gayab ho jayein
    setLogin(null);

    // 2. Data saaf karo
    localStorage.removeItem("Signup");
    document.cookie = "token=; path=/; max-age=0;";

    // 3. Mobile menu close karo
    setMenuOpen(false);

    // 4. Sabse aakhiri me navigate karo 'replace: true' ke sath
    navigate("/login", { replace: true });
  }

  return (
    <nav className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">Todo App</h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-lg font-medium">
          {login && (
            <>
              <Link to="/link" className="hover:text-blue-600">
                List
              </Link>
              <Link to="/add" className="hover:text-blue-600">
                Add Task
              </Link>
              <button
                onClick={logout}
                className="hover:text-blue-600 cursor-pointer bg-transparent border-0 font-medium text-lg"
              >
                Logout
              </button>
            </>
          )}

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 transition cursor-pointer"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-gray-100 dark:bg-gray-800 px-4 pb-4 flex flex-col gap-3 text-lg font-medium">
          {login && (
            <>
              <Link
                to="/link"
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-600"
              >
                List
              </Link>
              <Link
                to="/add"
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-600"
              >
                Add Task
              </Link>
              <button
                onClick={logout}
                className="text-left hover:text-blue-600 cursor-pointer bg-transparent border-0 font-medium text-lg"
              >
                Logout
              </button>
            </>
          )}

          <button
            onClick={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              setMenuOpen(false);
            }}
            className="mt-2 px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 cursor-pointer text-left"
          >
            {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
