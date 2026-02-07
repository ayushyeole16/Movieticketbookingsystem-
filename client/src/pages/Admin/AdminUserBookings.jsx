import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from '../../api/axios'

const AdminUserBookings = () => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(()=>{
    const load = async ()=>{
      try{
        setLoading(true)
        const res = await axios.get(`/bookings/user/${userId}`)
        setBookings(res.data || [])
      }catch(err){
        console.error(err)
        setError('Failed to load bookings')
      }finally{ setLoading(false) }
    }
    load()
  },[userId])

  return (
    <div className="p-6">
      <button onClick={()=>navigate(-1)} className="mb-4 px-3 py-1 rounded bg-gray-200">Back</button>
      <h2 className="text-2xl font-bold mb-4">User Bookings</h2>

      {loading ? <p>Loading...</p> : error ? <p className="text-red-600">{error}</p> : (
        bookings.length === 0 ? <p>No bookings for this user</p> : (
          <div className="grid gap-4">
            {bookings.map(b => (
              <div key={b._id} className="border rounded p-4 bg-white shadow">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">{b.show?.movie?.title || 'N/A'}</h3>
                    <p className="text-sm">Theatre: {b.show?.theatre || 'N/A'}</p>
                    <p className="text-sm">Date: {b.show?.showDate ? new Date(b.show.showDate).toLocaleDateString() : 'N/A'}</p>
                    <p className="text-sm">Time: {b.show?.showTime || 'N/A'}</p>
                    <p className="text-sm">Seats: {b.seats?.join(', ')}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{b.totalAmount}</p>
                    <p className="text-sm text-gray-500">Booked: {new Date(b.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  )
}

export default AdminUserBookings
