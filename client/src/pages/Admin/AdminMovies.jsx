import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux'
import { fetchMovies, deleteMovieAsync, updateMovieAsync } from '../../redux/slices/moviesSlice'
import EditMovieModal from '../../components/EditMovieModal'

const AdminMovies = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const movies = useSelector(state => state.movies.list)

  useEffect(() => {
    dispatch(fetchMovies())
  }, [])

  const deleteMovie = async (id) => {
    if (!window.confirm("Delete this movie?")) return;

    try {
      await dispatch(deleteMovieAsync(id)).unwrap()
      alert('Movie deleted')
    } catch (error) {
      alert("Delete failed")
    }
  }

  const saveMovie = async (form) => {
    try {
      await dispatch(updateMovieAsync({ id: editing._id, movie: form })).unwrap()
      setEditing(null)
      alert('Movie updated')
    } catch (err) {
      console.error(err)
      alert('Update failed')
    }
  }

  const filtered = movies.filter(m => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      (m.title || '').toLowerCase().includes(q) ||
      (m.genre || '').toLowerCase().includes(q) ||
      (m.language || '').toLowerCase().includes(q)
    )
  })

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">All Movies</h1>

        <button
          onClick={() => navigate("/admin/add-movie")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Movie
        </button>
      </div>

      <div className="mb-4">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title, genre or language" className="border p-2 rounded w-full" />
      </div>

      {filtered.length === 0 ? (
        <p>No movies available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(movie => (
            <div key={movie._id} className="bg-white p-4 rounded shadow flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">{movie.title}</h3>
                <p className="text-sm text-gray-500">{movie.genre} • {movie.language}</p>
                <p className="text-sm mt-2">Duration: {movie.duration} min</p>
                <p className="text-sm">Price: ₹{movie.price}</p>
                <p className="text-sm">Release: {movie.releaseDate ? new Date(movie.releaseDate).toLocaleDateString() : 'N/A'}</p>
              </div>

              <div className="mt-3 flex items-center justify-end space-x-2">
                <button onClick={()=>setEditing(movie)} className="px-3 py-1 rounded bg-blue-600 text-white">Edit</button>
                <button onClick={()=>deleteMovie(movie._id)} className="px-3 py-1 rounded bg-red-600 text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && <EditMovieModal movie={editing} onClose={()=>setEditing(null)} onSave={saveMovie} />}
    </div>
  )
}

export default AdminMovies
