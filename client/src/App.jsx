
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
 
// import Login from "./pages/Auth/Login";
// import Register from "./pages/Auth/Register";
 
// import Movies from "./pages/user/Movies";
// import Shows from "./pages/user/Shows";
// import Booking from "./pages/User/Booking";
 
// import AdminDashboard from "./pages/Admin/AdminDashboard";
// import AddMovie from "./pages/Admin/AddMovie";
// import AddShow from "./pages/Admin/AddShow";
// import MyBookings from "./pages/User/MyBookings";
// import UserDashboard from "./pages/User/UserDashboard";
// import EditMovie from "./pages/Admin/EditMovie";
// import AdminShows from "./pages/Admin/AdminShows";
// import AdminBookings from "./pages/Admin/AdminBookings";
// import AdminMovies from "./pages/Admin/AdminMovies";
// import AdminUserBookings from "./pages/Admin/AdminUserBookings";
// import ProtectedRoute from "../routes/ProtectedRoute";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
 
//         {/* ALWAYS OPEN LOGIN FIRST */}
//         <Route path="/" element={<Navigate to="/login" />} />
 
//         {/* AUTH */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
 
//         {/* USER */}
//         <Route path="/movies" element={<Movies />} />
//         <Route path="/shows/:movieId" element={<Shows />} />
//         <Route path="/book/:showId" element={<Booking />} />
//         <Route path="/my-bookings" element={<MyBookings/>}/>
//         <Route path="/user-dashboard" element={<UserDashboard/>}/>
//         {/* ADMIN */}
//         <Route path="/admin/dashboard" element={<AdminDashboard />} />
//         <Route path="/admin/add-movie" element={<AddMovie />} />
//         <Route path="/admin/add-show" element={<AddShow />} />
//         <Route path="/admin/edit-movie/:id" element={<EditMovie/>}/>
//         <Route path="/admin/shows" element={<AdminShows/>}/>
//         <Route path="/admin/bookings" element={<AdminBookings/>}/>
//         <Route path="/admin/movies" element={<AdminMovies/>}/>
//         <Route path="/admin/user-bookings/:userId" element={<AdminUserBookings/>}/>
 
//       </Routes>
//     </BrowserRouter>
//   );
// }
 
// export default App;
 
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

 
// //AUTH
// import Login from "./pages/Auth/Login";
// import Register from "./pages/Auth/Register";
// import UserLayout from "./layouts/UserLayout";
// import AdminLayout from "./layouts/AdminLayout";

 
// import Movies from "./pages/user/Movies";
// import Shows from "./pages/user/Shows";
// import Booking from "./pages/User/Booking";
 
// import AdminDashboard from "./pages/Admin/AdminDashboard";
// import AddMovie from "./pages/Admin/AddMovie";
// import AddShow from "./pages/Admin/AddShow";
// import MyBookings from "./pages/User/MyBookings";
// import UserDashboard from "./pages/User/UserDashboard";
// import EditMovie from "./pages/Admin/EditMovie";
// import AdminShows from "./pages/Admin/AdminShows";
// import AdminBookings from "./pages/Admin/AdminBookings";
// import AdminMovies from "./pages/Admin/AdminMovies";
// import AdminUserBookings from "./pages/Admin/AdminUserBookings";
// import ProtectedRoute from "./routes/ProtectedRoute";
 
// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
 
//         {/* Redirect root */}
//         <Route path="/" element={<Navigate to="/login" />} />
 
//         {/* AUTH ROUTES */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
 
//         {/* USER ROUTES */}
//         <Route
//           path="/movies"
//           element={
//             <ProtectedRoute role="user">
//               <Movies />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/shows/:movieId"
//           element={
//             <ProtectedRoute role="user">
//               <Shows />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/book/:showId"
//           element={
//             <ProtectedRoute role="user">
//               <Booking />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/my-bookings"
//           element={
//             <ProtectedRoute role="user">
//               <MyBookings />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/user-dashboard"
//           element={
//             <ProtectedRoute role="user">
//               <UserDashboard />
//             </ProtectedRoute>
//           }
//         />
 
//         {/* ADMIN ROUTES */}
//         <Route
//           path="/admin/dashboard"
//           element={
//             <ProtectedRoute role="admin">
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/admin/add-movie"
//           element={
//             <ProtectedRoute role="admin">
//               <AddMovie />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/admin/add-show"
//           element={
//             <ProtectedRoute role="admin">
//               <AddShow />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/admin/edit-movie/:id"
//           element={
//             <ProtectedRoute role="admin">
//               <EditMovie />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/admin/shows"
//           element={
//             <ProtectedRoute role="admin">
//               <AdminShows />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/admin/bookings"
//           element={
//             <ProtectedRoute role="admin">
//               <AdminBookings />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/admin/movies"
//           element={
//             <ProtectedRoute role="admin">
//               <AdminMovies />
//             </ProtectedRoute>
//           }
//         />
 
//         <Route
//           path="/admin/user-bookings/:userId"
//           element={
//             <ProtectedRoute role="admin">
//               <AdminUserBookings />
//             </ProtectedRoute>
//           }
//         />
 
//       </Routes>
//     </BrowserRouter>
//   );
// }
 
// export default App;
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
 
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";


 
import Movies from "./pages/user/Movies";
import Shows from "./pages/user/Shows";
import Booking from "./pages/User/Booking";
 
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AddMovie from "./pages/Admin/AddMovie";
import AddShow from "./pages/Admin/AddShow";
import MyBookings from "./pages/User/MyBookings";
import UserDashboard from "./pages/User/UserDashboard";
import EditMovie from "./pages/Admin/EditMovie";
import AdminShows from "./pages/Admin/AdminShows";
import AdminBookings from "./pages/Admin/AdminBookings";
import AdminMovies from "./pages/Admin/AdminMovies";
import AdminUserBookings from "./pages/Admin/AdminUserBookings";

 
function App() {
  return (
    <BrowserRouter>
      <Routes>
 
        {/* Redirect root */}
        <Route path="/" element={<Navigate to="/login" />} />
 
        {/* AUTH ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
 
        {/* USER ROUTES */}
        <Route
          path="/movies"
          element={
            <ProtectedRoute role="user">
              <Movies />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/shows/:movieId"
          element={
            <ProtectedRoute role="user">
              <Shows />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/book/:showId"
          element={
            <ProtectedRoute role="user">
              <Booking />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute role="user">
              <MyBookings />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute role="user">
              <UserDashboard /> {/* Logout button is here */}
            </ProtectedRoute>
          }
        />
 
        {/* ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard /> {/* Logout button is here */}
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/admin/add-movie"
          element={
            <ProtectedRoute role="admin">
              <AddMovie />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/admin/add-show"
          element={
            <ProtectedRoute role="admin">
              <AddShow />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/admin/edit-movie/:id"
          element={
            <ProtectedRoute role="admin">
              <EditMovie />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/admin/shows"
          element={
            <ProtectedRoute role="admin">
              <AdminShows />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute role="admin">
              <AdminBookings />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/admin/movies"
          element={
            <ProtectedRoute role="admin">
              <AdminMovies />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/admin/user-bookings/:userId"
          element={
            <ProtectedRoute role="admin">
              <AdminUserBookings />
            </ProtectedRoute>
          }
        />
 
      </Routes>
    </BrowserRouter>
  );
}
 
export default App;
 
