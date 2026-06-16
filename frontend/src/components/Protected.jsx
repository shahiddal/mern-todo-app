// import { Navigate } from "react-router-dom";

// export default function Protected({ children }) {
//   const user = localStorage.getItem("Signup");

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

import { Navigate } from "react-router-dom";

export default function Protected({ children }) {
  const user = localStorage.getItem("Signup");

  if (!user) {
    // replace tag lagana zaroori hai taaki history clean rahe
    return <Navigate to="/login" replace={true} />;
  }

  return children;
}
