import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";
import { useDispatch } from 'react-redux'
import { updateMovieAsync } from '../../redux/slices/moviesSlice'
 
const EditMovie = () => {
  const { id } = useParams();
  const navigate = useNavigate();
 
  const [movie, setMovie] = useState({
    title: "",
    language: "",
    duration: "",
    genre: "",
  });
  const dispatch = useDispatch()
 
  useEffect(() => {
    axiosInstance.get(`/movies/${id}`).then((res) => {
      setMovie(res.data);
    });
  }, [id]);
 
  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateMovieAsync({ id, movie })).unwrap()
      alert("Movie updated successfully");
      navigate("/admin/dashboard");
    } catch (error) {
      alert("Update failed");
    }
  };
 
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Edit Movie</h2>
 
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="title"
          value={movie.title}
          onChange={handleChange}
          className="border p-2 w-full"
          placeholder="Title"
        />
 
        <input
          name="language"
          value={movie.language}
          onChange={handleChange}
          className="border p-2 w-full"
          placeholder="Language"
        />
 
        <input
          name="duration"
          value={movie.duration}
          onChange={handleChange}
          className="border p-2 w-full"
          placeholder="Duration"
        />
 
        <input
          name="genre"
          value={movie.genre}
          onChange={handleChange}
          className="border p-2 w-full"
          placeholder="Genre"
        />
 
        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Update Movie
        </button>
      </form>
    </div>
  );
};
 
export default EditMovie;
 