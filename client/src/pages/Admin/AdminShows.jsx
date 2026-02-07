import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux'
import { fetchShows, deleteShowAsync, updateShowAsync } from '../../redux/slices/showsSlice'
import { fetchMovies } from '../../redux/slices/moviesSlice'
import EditShowModal from '../../components/EditShowModal'

const AdminShows = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [movieFilter, setMovieFilter] = useState('')
  const shows = useSelector(state => state.shows.list)
  const movies = useSelector(state => state.movies.list)

  useEffect(() => {
    dispatch(fetchShows())
    dispatch(fetchMovies())
  }, [])

  const deleteShow = async (id) => {
    if (!window.confirm("Delete this show?")) return;

    try {
      await dispatch(deleteShowAsync(id)).unwrap()
    } catch (error) {
      alert("Delete failed")
    }
  }

  const saveShow = async (form) => {
    try {
      await dispatch(updateShowAsync({ id: editing._id, show: form })).unwrap()
      setEditing(null)
      alert('Show updated')
    } catch (err) {
      console.error(err)
      alert('Update failed')
    }
  }
  const filtered = shows.filter(s => {
    const q = query.trim().toLowerCase()
    if (movieFilter && s.movie?._id !== movieFilter) return false
    if (!q) return true
    return (
      (s.theatre || '').toLowerCase().includes(q) ||
      (s.movie?.title || '').toLowerCase().includes(q) ||
      (s.showDate || '').toLowerCase().includes(q)
    )
  })

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Manage Shows</h1>

        <button
          onClick={() => navigate("/admin/add-show")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Show
        </button>
      </div>

      <div className="mb-4 flex flex-col md:flex-row md:items-center md:space-x-4">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search theatre, movie or date" className="border p-2 rounded w-full md:w-1/2" />
        <select value={movieFilter} onChange={e=>setMovieFilter(e.target.value)} className="border p-2 rounded mt-2 md:mt-0 md:w-1/3">
          <option value="">All Movies</option>
          {movies.map(m => (
            <option key={m._id} value={m._id}>{m.title}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p>No shows available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(show => (
            <div key={show._id} className="bg-white p-4 rounded shadow flex flex-col justify-between">
              <div>
                <h3 className="font-semibold">{show.movie?.title || 'NA'}</h3>
                <p className="text-sm text-gray-500">{show.theatre}</p>
                <p className="text-sm">Date: {show.showDate ? new Date(show.showDate).toLocaleDateString() : 'N/A'}</p>
                <p className="text-sm">Time: {show.showTime || 'N/A'}</p>
                <p className="text-sm">Price: ₹{show.price}</p>
                <p className="text-sm">Seats: {show.totalSeats} (booked: {show.bookedSeats?.length || 0})</p>
              </div>

              <div className="mt-3 flex items-center justify-end space-x-2">
                <button onClick={()=>setEditing(show)} className="px-3 py-1 rounded bg-blue-600 text-white">Edit</button>
                <button onClick={()=>deleteShow(show._id)} className="px-3 py-1 rounded bg-red-600 text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && <EditShowModal show={editing} onClose={()=>setEditing(null)} onSave={saveShow} />}
    </div>
  )
}

export default AdminShows

 