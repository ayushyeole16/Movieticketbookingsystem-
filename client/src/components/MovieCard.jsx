import React from 'react'

const MovieCard = ({ movie, onViewShows, onDetails }) => {
  // Render without requiring a poster image. Show a colored banner with title instead.
  const titleInitials = (movie.title || '')
    .split(' ')
    .map(s => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-[1.02] transition duration-200">
      <div className="h-28 md:h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="text-white text-2xl font-bold">{titleInitials || 'MV'}</div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">{movie.title}</h3>
        <p className="text-sm text-gray-500 mt-1 truncate">{movie.genre} • {movie.language}</p>
        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-sm text-gray-700">{movie.duration} min</p>
            <p className="text-sm font-bold mt-1">₹{movie.price}</p>
          </div>

          <div className="flex flex-col space-y-2">
            <button onClick={() => onViewShows(movie._id)} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">View Shows</button>
            <button onClick={() => onDetails(movie)} className="bg-gray-100 text-gray-800 px-3 py-1 rounded border">Details</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
