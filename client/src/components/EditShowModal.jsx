import React, { useState } from 'react'

const EditShowModal = ({ show, onClose, onSave }) => {
  const [form, setForm] = useState({
    theatre: show?.theatre || '',
    showDate: show?.showDate ? new Date(show.showDate).toISOString().split('T')[0] : '',
    totalSeats: show?.totalSeats || 50,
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
          <h3 className="text-lg font-bold">Edit Show</h3>
          <button type="button" onClick={onClose} className="text-gray-600">Close</button>
        </div>

        <div className="space-y-2">
          <input name="theatre" value={form.theatre} onChange={handleChange} placeholder="Theatre" className="w-full border p-2 rounded" />
          <input name="showDate" value={form.showDate} onChange={handleChange} type="date" className="w-full border p-2 rounded" />
          <input name="showTime" value={form.showTime} onChange={handleChange} placeholder="HH:MM AM/PM" className="w-full border p-2 rounded" />
          <input name="price" value={form.price} onChange={handleChange} type="number" className="w-full border p-2 rounded" />
          <input name="totalSeats" value={form.totalSeats} onChange={handleChange} type="number" className="w-full border p-2 rounded" />
        </div>

        <div className="mt-3 flex justify-end space-x-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default EditShowModal
