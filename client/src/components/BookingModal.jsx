import React from 'react'

const BookingModal = ({ booking, onClose, onCancel }) => {
  if (!booking) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose}></div>
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full z-10 p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-bold">Booking Details</h3>
            <p className="text-sm text-gray-500">User: {booking.user?.name || 'N/A'}</p>
          </div>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>

        <div className="space-y-2">
          <p><strong>Movie:</strong> {booking.show?.movie?.title || 'N/A'}</p>
          <p><strong>Theatre:</strong> {booking.show?.theatre || 'N/A'}</p>
          <p><strong>Show Date:</strong> {booking.show?.showDate ? new Date(booking.show.showDate).toLocaleDateString() : 'N/A'}</p>
          <p><strong>Show Time:</strong> {booking.show?.showTime || 'N/A'}</p>
          <p><strong>Seats:</strong> {booking.seats?.join(', ') || 'N/A'}</p>
          <p><strong>Amount:</strong> ₹{booking.totalAmount}</p>
          <p><strong>Booked At:</strong> {new Date(booking.createdAt).toLocaleString()}</p>
        </div>

        <div className="mt-4 flex justify-end space-x-2">
          <button onClick={() => onCancel(booking._id)} className="bg-red-600 text-white px-4 py-2 rounded">Cancel Booking</button>
          <button onClick={onClose} className="px-4 py-2 rounded border">Close</button>
        </div>
      </div>
    </div>
  )
}

export default BookingModal
