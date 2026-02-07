
 import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
 
const AddShow = () => {
  const navigate = useNavigate();
 
  const [movies, setMovies] = useState([]);
  const [movieId, setMovieId] = useState("");
  const [theatre, setTheatre] = useState("");
  const [showDate, setShowDate] = useState("");
  const [showTime, setShowTime] = useState("");
  const [price, setPrice] = useState("");
  const [totalSeats, setTotalSeats] = useState(50);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
 
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // 🔥 IMPORTANT
 
  // 🔒 Protect page
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
 
    if (role !== "admin") {
      alert("Admin access only");
      navigate("/");
    }
  }, [token, role, navigate]);
 
  // Fetch movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get("/api/movies", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setMovies(res.data);
      } catch (err) {
        setError("Failed to load movies");
      }
    };
    fetchMovies();
  }, [token]);
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
 
    try {
      await axios.post(
        "/api/shows",
        {
          movie: movieId,
          theatre,
          showDate,
          showTime,
          price,
          totalSeats
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
 
      alert("Show added successfully ✅");
      navigate("/admin/shows");
    } catch (err) {
      setError(err.response?.data?.message || "Admin access only");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🎬 Add New Show
        </h2>
 
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}
 
        <form onSubmit={handleSubmit} className="space-y-5">
 
          <select
            className="w-full border rounded-lg p-2"
            value={movieId}
            onChange={(e) => setMovieId(e.target.value)}
            required
          >
            <option value="">Select Movie</option>
            {movies.map((movie) => (
              <option key={movie._id} value={movie._id}>
                {movie.title}
              </option>
            ))}
          </select>
 
          <input
            type="text"
            placeholder="Theatre"
            className="w-full border rounded-lg p-2"
            value={theatre}
            onChange={(e) => setTheatre(e.target.value)}
            required
          />
 
          <input
            type="date"
            className="w-full border rounded-lg p-2"
            value={showDate}
            onChange={(e) => setShowDate(e.target.value)}
            required
          />
 
          <input
            type="text"
            placeholder="Show Time"
            className="w-full border rounded-lg p-2"
            value={showTime}
            onChange={(e) => setShowTime(e.target.value)}
            required
          />
 
          <input
            type="number"
            placeholder="Price"
            className="w-full border rounded-lg p-2"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
 
          <input
            type="number"
            placeholder="Total Seats"
            className="w-full border rounded-lg p-2"
            value={totalSeats}
            onChange={(e) => setTotalSeats(e.target.value)}
          />
 
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg text-white font-semibold 
              ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {loading ? "Adding Show..." : "Add Show"}
          </button>
        </form>
      </div>
    </div>
  );
};
 
export default AddShow;
 