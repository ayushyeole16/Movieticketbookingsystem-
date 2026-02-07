import React, { useState } from 'react'
import axios from '../api/axios'

const SeatSelector = ({ show, onClose, onBooked, initialSelected = [] }) => {
  const total = show.totalSeats || 0
  const booked = new Set(show.bookedSeats || [])
  const [selected, setSelected] = useState(initialSelected || [])
  const price = show.price || 0

  const toggleSeat = (n) => {
    if (booked.has(n)) return
    setSelected(prev => prev.includes(n) ? prev.filter(x=>x!==n) : [...prev, n])
  }

  const confirmBooking = async () => {
    if (selected.length === 0) return alert('Select at least one seat')
    try {
      
      const movieId = show.movie && (show.movie._id || show.movie)
      if (movieId) {
        const latest = await axios.get(`/shows/movie/${movieId}`)
        const list = latest.data.data || latest.data
        const fresh = list.find(s => s._id === show._id)
        const freshBooked = new Set(fresh?.bookedSeats || [])
        const conflicts = selected.filter(s => freshBooked.has(s))
        if (conflicts.length > 0) {
          alert(`Seats already booked: ${conflicts.join(', ')}. Please reselect.`)
        
          onBooked && onBooked(null)
          onClose()
          return
        }
      }

      const res = await axios.post('/bookings', {
        showId: show._id,
        seats: selected,
        totalAmount: selected.length * price,
      })
      

      await new Promise(resolve => setTimeout(resolve, 500))
      
      onBooked && onBooked(res.data)
      alert('Booking successful! ✅')
      onClose()
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || 'Booking failed')
    }
  }

  const seats = Array.from({length: total}, (_,i)=>i+1)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose}></div>
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full z-10 p-4 flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center mb-3 flex-shrink-0">
          <h3 className="text-lg font-bold">Select Seats — {show.theatre}</h3>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>

        <div className="grid grid-cols-8 gap-2 mb-4 overflow-y-auto flex-grow p-2 border rounded">
          {seats.map(n=>{
            const isBooked = booked.has(n)
            const isSelected = selected.includes(n)
            return (
              <button
                key={n}
                onClick={()=>toggleSeat(n)}
                disabled={isBooked}
                className={`py-2 rounded text-sm font-medium ${isBooked ? 'bg-red-300 cursor-not-allowed' : isSelected ? 'bg-green-500 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
              >{n}</button>
            )
          })}
        </div>

        <div className="flex items-center justify-between flex-shrink-0 pt-3 border-t">
          <div>
            <p>Selected: <strong>{selected.length}</strong></p>
            <p>Total: <strong>₹{selected.length * price}</strong></p>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={confirmBooking} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Confirm Booking</button>
            <button onClick={onClose} className="px-4 py-2 rounded border hover:bg-gray-50">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SeatSelector
