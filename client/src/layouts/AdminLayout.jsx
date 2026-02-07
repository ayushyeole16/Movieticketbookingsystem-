// import { Outlet } from "react-router-dom";
// import Logout from "../pages/Auth/Logout";
 
// const AdminLayout = () => {
//   return (
//     <div className="min-h-screen p-6">
//       <div className="flex justify-between items-center mb-6 border-b pb-4">
//         <h2 className="text-2xl font-bold">Admin Dashboard</h2>
//         <Logout />
//       </div>
//       <Outlet />
//     </div>
//   );
// };
 
// export default AdminLayout;
import { Outlet } from "react-router-dom";
import Logout from "../pages/Auth/Logout";
 
const AdminLayout = () => {
  return (
    <div className="min-h-screen p-6">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <Logout />
      </div>
 
      <Outlet />
    </div>
  );
};
 
export default AdminLayout;
 