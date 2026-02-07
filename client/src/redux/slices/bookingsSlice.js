import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from '../../api/axios'

const initialState = {
  list: [],
  status: 'idle',
  error: null,
}

export const fetchAllBookings = createAsyncThunk('bookings/fetchAll', async () => {
  const res = await axios.get('/bookings/all')
  return res.data
})

export const deleteBookingAsync = createAsyncThunk('bookings/delete', async (id) => {
  await axios.delete(`/bookings/${id}`)
  return id
})

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllBookings.pending, (state) => { state.status = 'loading' })
      .addCase(fetchAllBookings.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload })
      .addCase(fetchAllBookings.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })

      .addCase(deleteBookingAsync.fulfilled, (state, action) => {
        state.list = state.list.filter(b => b._id !== action.payload)
      })
  }
})

export default bookingsSlice.reducer
