
 
// import { Link } from "react-router-dom";
// import Logout from "../Auth/Logout";
 
// const UserDashboard = () => {
//   return (
//     <div className="p-6">
//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold">User Dashboard</h2>
//         <Logout />
//       </div>
 
//       {/* BUTTONS */}
//       <div className="grid gap-4">
//         <Link
//           to="/movies"
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           View Movies
//         </Link>
 
//         <Link
//           to="/my-bookings"
//           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//         >
//           My Bookings
//         </Link>
//       </div>
//     </div>
//   );
// };
 
// export default UserDashboard;
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
 
const UserDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
 
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };
 
  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">User Dashboard</h2>
 
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
 
      {/* BUTTONS */}
      <div className="grid gap-4">
        <Link
          to="/movies"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Movies
        </Link>
 
        <Link
          to="/my-bookings"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          My Bookings
        </Link>
      </div>
    </div>
  );
};
 
export default UserDashboard;
 
 