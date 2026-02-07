import { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllBookings, deleteBookingAsync } from '../../redux/slices/bookingsSlice'
import BookingModal from '../../components/BookingModal'

const AdminBookings = () => {
  const dispatch = useDispatch()
  const bookings = useSelector(state => state.bookings.list)
  const status = useSelector(state => state.bookings.status)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(()=>{
    dispatch(fetchAllBookings())
  },[])

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return
    try {
      await dispatch(deleteBookingAsync(id)).unwrap()
      alert('Booking cancelled')
    } catch (err) {
      console.error(err)
      alert('Cancel failed')
    }
  }

  const filtered = bookings.filter(b => {
    if (!query) return true
    const q = query.toLowerCase()
    return (b.user?.name || '').toLowerCase().includes(q) || (b.show?.movie?.title || '').toLowerCase().includes(q)
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Bookings</h1>

      <div className="mb-4 flex items-center space-x-2">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by user or movie" className="border p-2 rounded w-full" />
      </div>

      {status === 'loading' ? (
        <p>Loading bookings...</p>
      ) : filtered.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(b => (
            <div key={b._id} className="bg-white p-4 rounded shadow flex flex-col justify-between">
              <div>
                <h3 className="font-semibold">{b.show?.movie?.title || 'N/A'}</h3>
                <p className="text-sm text-gray-500">User: {b.user?.name || 'N/A'}</p>
                <p className="text-sm">Date: {b.show?.showDate ? new Date(b.show.showDate).toLocaleDateString() : 'N/A'}</p>
                <p className="text-sm">Time: {b.show?.showTime || 'N/A'}</p>
                <p className="text-sm">Seats: {b.seats?.join(', ')}</p>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold">₹{b.totalAmount}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={()=>setSelected(b)} className="px-3 py-1 rounded bg-gray-100">Details</button>
                  <button onClick={()=>handleCancel(b._id)} className="px-3 py-1 rounded bg-red-600 text-white">Cancel</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && <BookingModal booking={selected} onClose={()=>setSelected(null)} onCancel={handleCancel} />}
    </div>
  )
}

export default AdminBookings;
 