
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from 'react-redux'
// import { fetchMovies, deleteMovieAsync } from '../../redux/slices/moviesSlice'
// import { fetchShows, deleteShowAsync } from '../../redux/slices/showsSlice'
// import { useNavigate } from "react-router-dom";
// import axiosInstance from "../../api/axios";
// import { logout } from "../../redux/slices/authSlice";


// import {
//   PieChart, Pie, Cell, Legend, ResponsiveContainer,
//   BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
// } from "recharts";

// const AdminDashboard = () => {
//   const navigate = useNavigate();
//   const [stats, setStats] = useState({ movies: 0, shows: 0, bookings: 0, users: 0 });
//   const moviesFromStore = useSelector(state => state.movies.list)
//   const movies = moviesFromStore
//   const dispatch = useDispatch()
//   const [shows, setShows] = useState([]);
//   const [usersList, setUsersList] = useState([]);
//   const [allBookings, setAllBookings] = useState([]);
//   const [movieSearch, setMovieSearch] = useState("");
//   const [selectedMovieFilter, setSelectedMovieFilter] = useState("");
//   const [showSearch, setShowSearch] = useState("");
//   useEffect(() => {
//     dispatch(fetchMovies())
//     fetchStatsAndData();
//   }, []);
//   const fetchStatsAndData = async () => {
//     try {
//       const [moviesRes, showsRes, bookingsRes, usersRes] = await Promise.all([
//         axiosInstance.get("/movies"),
//         axiosInstance.get("/shows/all"),
//         axiosInstance.get("/bookings/all"),
//         axiosInstance.get("/users"),
//       ]);
//       setStats({
//         movies: moviesRes.data?.length || 0,
//         shows: showsRes.data?.length || 0,
//         bookings: bookingsRes.data?.length || 0,
//         users: usersRes.data?.length || 0,
//       });
//       // movies are stored in Redux; stats use server counts
//       setShows(showsRes.data || []);
//       // store users on local variable for display
//       setUsersList(usersRes.data || [])
//       setAllBookings(bookingsRes.data || [])
//     } catch (error) {
//       console.error("Error fetching data", error);
//     }
//   };
//   const handleDeleteMovie = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this movie?")) return;
//     try {
//       await dispatch(deleteMovieAsync(id)).unwrap()
//       dispatch(fetchMovies())
//       fetchStatsAndData();
//       alert("Movie deleted successfully");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to delete movie");
//     }
//   };
//   const handleDeleteShow = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this show?")) return;
//     try {
//       await dispatch(deleteShowAsync(id)).unwrap()
//       dispatch(fetchShows())
//       fetchStatsAndData();
//       alert("Show deleted successfully");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to delete show");
//     }
//   };
 
//   // ===== Charts Data =====
//   const totalStatsData = [
//     { name: "Movies", value: stats.movies, color: "#3B82F6" },
//     { name: "Shows", value: stats.shows, color: "#10B981" },
//     { name: "Bookings", value: stats.bookings, color: "#FACC15" },
//     { name: "Users", value: stats.users, color: "#EF4444" },
//   ];
 
//   const showsPerMovieData = movies.map((movie) => {
//     const movieShowsCount = shows.filter(show => show.movie?._id === movie._id).length;
//     return { movie: movie.title, shows: movieShowsCount };
//   });
 
//   const COLORS = totalStatsData.map(item => item.color);

//  const handleLogout = () => {
//     dispatch(logout());
//     navigate("/login");
//   };
 
 
//   // ===== Filtered Data =====
//   const filteredMovies = movies.filter(movie =>
//     movie.title.toLowerCase().includes(movieSearch.toLowerCase())
//   );
 
//   const filteredShows = shows.filter(show => {
//     const matchesMovieFilter = selectedMovieFilter ? show.movie?._id === selectedMovieFilter : true;
//     const matchesSearch = show.movie?.title.toLowerCase().includes(showSearch.toLowerCase());
//     return matchesMovieFilter && matchesSearch;
//   });
 
//   return (
    
    
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>

//       <div className="flex justify-between items-center mb-6">
        
 
//         <button
//           onClick={handleLogout}
//          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
// >
//            Logout
//         </button>
//      </div>
 
//       {/* ===== Stats Cards ===== */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
//         <div
//           className="bg-blue-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
//           onClick={() => navigate("/admin/movies")}
//         >
//           <h3 className="text-gray-700 font-semibold mb-2">Total Movies</h3>
//           <p className="text-2xl font-bold text-gray-900">{stats.movies}</p>
//         </div>
 
//         <div
//           className="bg-green-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
//           onClick={() => navigate("/admin/shows")}
//         >
//           <h3 className="text-gray-700 font-semibold mb-2">Total Shows</h3>
//           <p className="text-2xl font-bold text-gray-900">{stats.shows}</p>
//         </div>
 
//         <div
//           className="bg-yellow-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
//           onClick={() => navigate("/admin/bookings")}
//         >
//           <h3 className="text-gray-700 font-semibold mb-2">Total Bookings</h3>
//           <p className="text-2xl font-bold text-gray-900">{stats.bookings}</p>
//         </div>

//         <div
//           className="bg-red-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
//           onClick={() => document.getElementById('users-section')?.scrollIntoView({ behavior: 'smooth' })}
//         >
//           <h3 className="text-gray-700 font-semibold mb-2">Total Users</h3>
//           <p className="text-2xl font-bold text-gray-900">{stats.users}</p>
//         </div>
//       </div>
 
//       {/* ===== Action Buttons ===== */}
//       <div className="mb-6 space-x-3">
//         <button
//           onClick={() => navigate("/admin/add-movie")}
//           className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
//         >
//           + Add Movie
//         </button>
 
//         <button
//           onClick={() => navigate("/admin/shows")}
//           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//         >
//           Manage Shows
//         </button>
 
//         <button
//           onClick={() => navigate("/admin/bookings")}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           View Bookings
//         </button>
//       </div>
 
//       {/* ===== Movie Search ===== */}
//       <div className="mb-4 flex flex-col md:flex-row md:items-center md:space-x-4">
//         <input
//           type="text"
//           placeholder="Search movies by title..."
//           className="border p-2 rounded w-full md:w-1/2 focus:ring-2 focus:ring-blue-500"
//           value={movieSearch}
//           onChange={(e) => setMovieSearch(e.target.value)}
//         />
 
//         <select
//           className="border p-2 rounded mt-2 md:mt-0 w-full md:w-1/3 focus:ring-2 focus:ring-green-500"
//           value={selectedMovieFilter}
//           onChange={(e) => setSelectedMovieFilter(e.target.value)}
//         >
//           <option value="">All Shows</option>
//           {movies.map(movie => (
//             <option key={movie._id} value={movie._id}>{movie.title}</option>
//           ))}
//         </select>
 
//         <input
//           type="text"
//           placeholder="Search shows by movie..."
//           className="border p-2 rounded mt-2 md:mt-0 w-full md:w-1/3 focus:ring-2 focus:ring-yellow-500"
//           value={showSearch}
//           onChange={(e) => setShowSearch(e.target.value)}
//         />
//       </div>
 
//       {/* ===== Movies Table ===== */}
//       <h2 className="text-xl font-bold mb-4 text-gray-800">Movies</h2>
 
//       {filteredMovies.length === 0 ? (
//         <p>No movies found</p>
//       ) : (
//         <table className="w-full border mb-8">
//           <thead className="bg-gray-200">
//             <tr>
//               <th className="p-2 border">Title</th>
//               <th className="p-2 border">Language</th>
//               <th className="p-2 border">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredMovies.map((movie) => (
//               <tr key={movie._id}>
//                 <td className="p-2 border">{movie.title}</td>
//                 <td className="p-2 border">{movie.language}</td>
//                 <td className="p-2 border space-x-2">
//                   <button
//                     onClick={() => navigate(`/admin/edit-movie/${movie._id}`)}
//                     className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
//                   >
//                     Edit
//                   </button>
 
//                   <button
//                     onClick={() => handleDeleteMovie(movie._id)}
//                     className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
 
//       {/* ===== Users List ===== */}
//       <h2 id="users-section" className="text-xl font-bold mb-4 text-gray-800 mt-6">Users</h2>

//       {usersList.length === 0 ? (
//         <p>No users found</p>
//       ) : (
//         <table className="w-full border mb-8">
//           <thead className="bg-gray-200">
//             <tr>
//               <th className="p-2 border">Name</th>
//               <th className="p-2 border">Email</th>
//               <th className="p-2 border">Role</th>
//               <th className="p-2 border">Bookings</th>
//             </tr>
//           </thead>
//           <tbody>
//             {usersList.map(user => {
//               const bookingCount = allBookings.filter(b => (b.user && (b.user._id === user._id || b.user === user._id))).length
//               return (
//                 <tr key={user._id}>
//                   <td className="p-2 border">{user.name}</td>
//                   <td className="p-2 border">{user.email}</td>
//                   <td className="p-2 border">{user.role}</td>
//                   <td className="p-2 border">
//                     <button onClick={() => navigate(`/admin/user-bookings/${user._id}`)} className="text-blue-600 hover:underline">
//                       {bookingCount}
//                     </button>
//                   </td>
//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>
//       )}

//       {/* === Shows Table ===== */}
//       <h2 className="text-xl font-bold mb-4 text-gray-800">Shows</h2>
 
//       {filteredShows.length === 0 ? (
//         <p>No shows found</p>
//       ) : (
//         <table className="w-full border mb-8">
//           <thead className="bg-gray-200">
//             <tr>
//               <th className="p-2 border">Movie</th>
//               <th className="p-2 border">Theatre</th>
//               <th className="p-2 border">Date</th>
//               <th className="p-2 border">Time</th>
//               <th className="p-2 border">Price</th>
//               <th className="p-2 border">Seats</th>
//               <th className="p-2 border">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredShows.map(show => (
//               <tr key={show._id}>
//                 <td className="p-2 border">{show.movie?.title || "Unknown"}</td>
//                 <td className="p-2 border">{show.theatre}</td>
//                 <td className="p-2 border">{new Date(show.showDate).toLocaleDateString()}</td>
//                 <td className="p-2 border">{show.showTime}</td>
//                 <td className="p-2 border">{show.price}</td>
//                 <td className="p-2 border">{show.totalSeats}</td>
//                 <td className="p-2 border space-x-2">
//                   <button
//                     onClick={() => handleDeleteShow(show._id)}
//                     className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
 
//       {/* ==== Charts ===== */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Total Stats Pie Chart */}
//         <div className="bg-white p-4 rounded-xl shadow">
//           <h3 className="text-lg font-semibold mb-2 text-gray-700 text-center">
//             Total Stats
//           </h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <PieChart>
//               <Pie
//                 data={totalStatsData}
//                 dataKey="value"
//                 nameKey="name"
//                 cx="50%"
//                 cy="50%"
//                 outerRadius={80}
//                 fill="#8884d8"
//                 label
//               >
//                 {totalStatsData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Legend verticalAlign="bottom" height={36} />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
 
//         {/* Shows per Movie Bar Chart */}
//         <div className="bg-white p-4 rounded-xl shadow">
//           <h3 className="text-lg font-semibold mb-2 text-gray-700 text-center">
//             Shows per Movie
//           </h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart
//               data={showsPerMovieData}
//               margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="movie" />
//               <YAxis allowDecimals={false} />
//               <Tooltip />
//               <Bar dataKey="shows" fill="#10B981" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// };
 
// export default AdminDashboard;
 
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux'
import { fetchMovies, deleteMovieAsync } from '../../redux/slices/moviesSlice'
import { fetchShows, deleteShowAsync } from '../../redux/slices/showsSlice'
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";
import { logout } from "../../redux/slices/authSlice";

import {
  PieChart, Pie, Cell, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ movies: 0, shows: 0, bookings: 0, users: 0 });
  const moviesFromStore = useSelector(state => state.movies.list)
  const movies = moviesFromStore
  const dispatch = useDispatch()
  const [shows, setShows] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [allBookings, setAllBookings] = useState([]);
  const [movieSearch, setMovieSearch] = useState("");
  const [selectedMovieFilter, setSelectedMovieFilter] = useState("");
  const [showSearch, setShowSearch] = useState("");
  
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  useEffect(() => {
    dispatch(fetchMovies())
    fetchStatsAndData();
  }, []);

  const fetchStatsAndData = async () => {
    try {
      const [moviesRes, showsRes, bookingsRes, usersRes] = await Promise.all([
        axiosInstance.get("/movies"),
        axiosInstance.get("/shows/all"),
        axiosInstance.get("/bookings/all"),
        axiosInstance.get("/users"),
      ]);
      setStats({
        movies: moviesRes.data?.length || 0,
        shows: showsRes.data?.length || 0,
        bookings: bookingsRes.data?.length || 0,
        users: usersRes.data?.length || 0,
      });
      // movies are stored in Redux; stats use server counts
      setShows(showsRes.data || []);
      // store users on local variable for display
      setUsersList(usersRes.data || [])
      setAllBookings(bookingsRes.data || [])
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;
    try {
      await dispatch(deleteMovieAsync(id)).unwrap()
      dispatch(fetchMovies())
      fetchStatsAndData();
      alert("Movie deleted successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to delete movie");
    }
  };

  const handleDeleteShow = async (id) => {
    if (!window.confirm("Are you sure you want to delete this show?")) return;
    try {
      await dispatch(deleteShowAsync(id)).unwrap()
      dispatch(fetchShows())
      fetchStatsAndData();
      alert("Show deleted successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to delete show");
    }
  };

  // ===== Charts Data =====
  const totalStatsData = [
    { name: "Movies", value: stats.movies, color: "#3B82F6" },
    { name: "Shows", value: stats.shows, color: "#10B981" },
    { name: "Bookings", value: stats.bookings, color: "#FACC15" },
    { name: "Users", value: stats.users, color: "#EF4444" },
  ];

  const showsPerMovieData = movies.map((movie) => {
    const movieShowsCount = shows.filter(show => show.movie?._id === movie._id).length;
    return { movie: movie.title, shows: movieShowsCount };
  });

  const COLORS = totalStatsData.map(item => item.color);

  // ===== Filtered Data =====
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(movieSearch.toLowerCase())
  );

  const filteredShows = shows.filter(show => {
    const matchesMovieFilter = selectedMovieFilter ? show.movie?._id === selectedMovieFilter : true;
    const matchesSearch = show.movie?.title.toLowerCase().includes(showSearch.toLowerCase());
    return matchesMovieFilter && matchesSearch;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* HEADER WITH TITLE AND LOGOUT BUTTON AT TOP RIGHT */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold mb-0 text-gray-800">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
      
      {/* ===== Stats Cards ===== */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div
          className="bg-blue-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
          onClick={() => navigate("/admin/movies")}
        >
          <h3 className="text-gray-700 font-semibold mb-2">Total Movies</h3>
          <p className="text-2xl font-bold text-gray-900">{stats.movies}</p>
        </div>

        <div
          className="bg-green-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
          onClick={() => navigate("/admin/shows")}
        >
          <h3 className="text-gray-700 font-semibold mb-2">Total Shows</h3>
          <p className="text-2xl font-bold text-gray-900">{stats.shows}</p>
        </div>

        <div
          className="bg-yellow-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
          onClick={() => navigate("/admin/bookings")}
        >
          <h3 className="text-gray-700 font-semibold mb-2">Total Bookings</h3>
          <p className="text-2xl font-bold text-gray-900">{stats.bookings}</p>
        </div>
        <div
          className="bg-red-100 p-5 rounded-xl shadow hover:scale-105 transition cursor-pointer"
          onClick={() => document.getElementById('users-section')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <h3 className="text-gray-700 font-semibold mb-2">Total Users</h3>
          <p className="text-2xl font-bold text-gray-900">{stats.users}</p>
        </div>
      </div>

      {/* ===== Action Buttons ===== */}
      <div className="mb-6 space-x-3">
        <button
          onClick={() => navigate("/admin/add-movie")}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          + Add Movie
        </button>

        <button
          onClick={() => navigate("/admin/shows")}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Manage Shows
        </button>

        <button
          onClick={() => navigate("/admin/bookings")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Bookings
        </button>
      </div>

      {/* ===== Movie Search ===== */}
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:space-x-4">
        <input
          type="text"
          placeholder="Search movies by title..."
          className="border p-2 rounded w-full md:w-1/2 focus:ring-2 focus:ring-blue-500"
          value={movieSearch}
          onChange={(e) => setMovieSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded mt-2 md:mt-0 w-full md:w-1/3 focus:ring-2 focus:ring-green-500"
          value={selectedMovieFilter}
          onChange={(e) => setSelectedMovieFilter(e.target.value)}
        >
          <option value="">All Shows</option>
          {movies.map(movie => (
            <option key={movie._id} value={movie._id}>{movie.title}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search shows by movie..."
          className="border p-2 rounded mt-2 md:mt-0 w-full md:w-1/3 focus:ring-2 focus:ring-yellow-500"
          value={showSearch}
          onChange={(e) => setShowSearch(e.target.value)}
        />
      </div>

      {/* ===== Movies Table ===== */}
      <h2 className="text-xl font-bold mb-4 text-gray-800">Movies</h2>

      {filteredMovies.length === 0 ? (
        <p>No movies found</p>
      ) : (
        <table className="w-full border mb-8">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Language</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMovies.map((movie) => (
              <tr key={movie._id}>
                <td className="p-2 border">{movie.title}</td>
                <td className="p-2 border">{movie.language}</td>
                <td className="p-2 border space-x-2">
                  <button
                    onClick={() => navigate(`/admin/edit-movie/${movie._id}`)}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteMovie(movie._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ===== Users List ===== */}
      <h2 id="users-section" className="text-xl font-bold mb-4 text-gray-800 mt-6">Users</h2>
      {usersList.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table className="w-full border mb-8">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Bookings</th>
            </tr>
          </thead>
          <tbody>
            {usersList.map(user => {
              const bookingCount = allBookings.filter(b => (b.user && (b.user._id === user._id || b.user === user._id))).length
              return (
                <tr key={user._id}>
                  <td className="p-2 border">{user.name}</td>
                  <td className="p-2 border">{user.email}</td>
                  <td className="p-2 border">{user.role}</td>
                  <td className="p-2 border">
                    <button onClick={() => navigate(`/admin/user-bookings/${user._id}`)} className="text-blue-600 hover:underline">
                      {bookingCount}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
      
      {/* === Shows Table ===== */}
      <h2 className="text-xl font-bold mb-4 text-gray-800">Shows</h2>
      {filteredShows.length === 0 ? (
        <p>No shows found</p>
      ) : (
        <table className="w-full border mb-8">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Movie</th>
              <th className="p-2 border">Theatre</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Time</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Seats</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredShows.map(show => (
              <tr key={show._id}>
                <td className="p-2 border">{show.movie?.title || "Unknown"}</td>
                <td className="p-2 border">{show.theatre}</td>
                <td className="p-2 border">{new Date(show.showDate).toLocaleDateString()}</td>
                <td className="p-2 border">{show.showTime}</td>
                <td className="p-2 border">{show.price}</td>
                <td className="p-2 border">{show.totalSeats}</td>
                <td className="p-2 border space-x-2">
                  <button
                    onClick={() => handleDeleteShow(show._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ==== Charts ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Stats Pie Chart */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-2 text-gray-700 text-center">
            Total Stats
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={totalStatsData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {totalStatsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Shows per Movie Bar Chart */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-2 text-gray-700 text-center">
            Shows per Movie
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={showsPerMovieData}
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="movie" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="shows" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
