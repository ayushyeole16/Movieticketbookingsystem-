// // import { useDispatch } from "react-redux";
// // import { useNavigate } from "react-router-dom";

 
// // const Logout = () => {
// //   const dispatch = useDispatch();
// //   const navigate = useNavigate();
 
// //   const handleLogout = () => {
// //     if (!window.confirm("Are you sure you want to logout?")) return;
 
 
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("role");
 
// //     // clear redux state
// //     dispatch(logout());
 
// //     // redirect to login
// //     navigate("/login");
// //   };
 
// //   return (
// //     <button
// //       onClick={handleLogout}
// //       className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
// //     >
// //       Logout
// //     </button>
// //   );
// // };

 
// export default Logout;
 
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
 
const Logout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
 
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };
 
  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
    >
      Logout
    </button>
  );
};
 
export default Logout;
 