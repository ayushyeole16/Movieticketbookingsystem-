// import { useSelector } from "react-redux";
// import { Navigate, Outlet } from "react-router-dom";
 
// const ProtectedRoute = ({ allowedRole }) => {
//   const { token, user } = useSelector((state) => state.auth);
 
//   // 1️⃣ If not logged in → go to login
//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }
 
//   // 2️⃣ If role-based protection needed
//   if (allowedRole && user?.role !== allowedRole) {
//     return <Navigate to="/login" replace />;
//   }
 
//   // 3️⃣ Authorized → show page
//   return <Outlet />;
// };
 
// export default ProtectedRoute;
// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children, role }) => {
//   const token = localStorage.getItem("token");
//   const userRole = localStorage.getItem("role");
  
//   // Check if logged in
//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   // Check role if needed
//   if (role && role !== userRole) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;
import { Navigate } from "react-router-dom";
 
const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");
 
  // Not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }
 
  // Role-based access
  if (role && role !== userRole) {
    return <Navigate to="/login" replace />;
  }
 
  return children;
};
 
export default ProtectedRoute;
 
 
 