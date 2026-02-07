import React from 'react'

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose}></div>

      <div className="bg-white rounded-lg shadow-xl max-w-xl w-full z-10 overflow-hidden">
        <div className="p-4 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold">{movie.title}</h2>
            <p className="text-sm text-gray-500">{movie.genre} • {movie.language} • {movie.duration} min</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">Close</button>
        </div>

        <div className="p-4 border-t">
          <p className="text-gray-700">{movie.description || 'No description available.'}</p>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm text-gray-500">Release Date</h4>
              <p className="font-medium">{movie.releaseDate ? new Date(movie.releaseDate).toLocaleDateString() : 'N/A'}</p>
            </div>

            <div>
              <h4 className="text-sm text-gray-500">Price</h4>
              <p className="font-medium">₹{movie.price}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieModal
