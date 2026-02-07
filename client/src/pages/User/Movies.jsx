// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from 'react-redux'
// import { fetchMovies } from '../../redux/slices/moviesSlice'
// import MovieCard from '../../components/MovieCard'
// import MovieModal from '../../components/MovieModal'
// import { logout } from "../../redux/slices/authSlice";
 
// const Movies = () => {
//   const movies = useSelector(state => state.movies.list)
//   const dispatch = useDispatch()
//   const [selected, setSelected] = useState(null)
//   const navigate = useNavigate();

//   const handleLogout=()=>{
//     dispatch(logout());
//     navigate("/login");
//   }
 
//   useEffect(() => {
//     dispatch(fetchMovies())
//   }, []);
 
//   return (
//     <div className="p-8 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold mb-6">Now Showing 🎬</h1>

//        <button
//           onClick={handleLogout}
//           className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
//         >
//           Logout
//         </button>
      

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {movies.map((movie) => (
//           <MovieCard key={movie._id} movie={movie} onViewShows={(id)=>navigate(`/shows/${id}`)} onDetails={(m)=>setSelected(m)} />
//         ))}
//       </div>

//       {selected && <MovieModal movie={selected} onClose={()=>setSelected(null)} />}
//     </div>
//   );
// };
 
// export default Movies;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux'
import { fetchMovies } from '../../redux/slices/moviesSlice'
import MovieCard from '../../components/MovieCard'
import MovieModal from '../../components/MovieModal'
import { logout } from "../../redux/slices/authSlice";

const Movies = () => {
  const movies = useSelector(state => state.movies.list)
  const dispatch = useDispatch()
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate();

  const handleLogout=()=>{
    dispatch(logout());
    navigate("/login");
  }

  useEffect(() => {
    dispatch(fetchMovies())
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Flex container for header section */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Now Showing 🎬</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} onViewShows={(id)=>navigate(`/shows/${id}`)} onDetails={(m)=>setSelected(m)} />
        ))}
      </div>
      {selected && <MovieModal movie={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
};

export default Movies;