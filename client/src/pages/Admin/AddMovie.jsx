import { useState } from "react";
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createMovieAsync, fetchMovies } from "../../redux/slices/moviesSlice";
 
const AddMovie = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    duration: "",
    language: "",
    releaseDate: "",
    price: "",
  });
 
  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createMovieAsync(movie)).unwrap()
     
      alert("Movie added successfully");
      setMovie({
        title: "",
        genre: "",
        duration: "",
        language: "",
        releaseDate: "",
        price: "",
      });
      navigate('/admin/dashboard')
      dispatch(fetchMovies()).catch(err => console.error('Failed to refresh movies', err))
    } catch (error) {
      console.error(error);
      alert("Failed to add movie");
    }
  };
 
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Add Movie</h1>
 
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md max-w-md"
      >
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={movie.title}
          onChange={handleChange}
          className="w-full p-2 mb-3 border"
          required
        />
 
        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={movie.genre}
          onChange={handleChange}
          className="w-full p-2 mb-3 border"
          required
        />
 
        <input
          type="number"
          name="duration"
          placeholder="Duration (minutes)"
          value={movie.duration}
          onChange={handleChange}
          className="w-full p-2 mb-3 border"
          required
        />
 
        <input
          type="text"
          name="language"
          placeholder="Language"
          value={movie.language}
          onChange={handleChange}
          className="w-full p-2 mb-3 border"
          required
        />
 
        <input
          type="date"
          name="releaseDate"
          value={movie.releaseDate}
          onChange={handleChange}
          className="w-full p-2 mb-3 border"
        />
 
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={movie.price}
          onChange={handleChange}
          className="w-full p-2 mb-3 border"
          required
        />
 
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Add Movie
        </button>
      </form>
    </div>
  );
};
 
export default AddMovie;
 