import React, { useState } from 'react'

const EditMovieModal = ({ movie, onClose, onSave }) => {
  const [form, setForm] = useState({
    title: movie?.title || '',
    genre: movie?.genre || '',
    duration: movie?.duration || 0,
    language: movie?.language || '',
    releaseDate: movie?.releaseDate ? new Date(movie.releaseDate).toISOString().split('T')[0] : '',
    price: movie?.price || 0,
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    onSave && onSave(form)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose}></div>
      <form onSubmit={submit} className="bg-white rounded-lg shadow-xl max-w-md w-full z-10 p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold">Edit Movie</h3>
          <button type="button" onClick={onClose} className="text-gray-600">Close</button>
        </div>

        <div className="space-y-2">
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full border p-2 rounded" />
          <input name="genre" value={form.genre} onChange={handleChange} placeholder="Genre" className="w-full border p-2 rounded" />
          <input name="duration" value={form.duration} onChange={handleChange} type="number" placeholder="Duration (minutes)" className="w-full border p-2 rounded" />
          <input name="language" value={form.language} onChange={handleChange} placeholder="Language" className="w-full border p-2 rounded" />
          <input name="releaseDate" value={form.releaseDate} onChange={handleChange} type="date" className="w-full border p-2 rounded" />
          <input name="price" value={form.price} onChange={handleChange} type="number" placeholder="Price" className="w-full border p-2 rounded" />
        </div>

        <div className="mt-3 flex justify-end space-x-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default EditMovieModal
