import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from '../../api/axios'

const initialState = {
  list: [],
  status: 'idle',
  error: null,
}

export const fetchShows = createAsyncThunk('shows/fetchShows', async () => {
  const res = await axios.get('/shows/all')
  return res.data
})

export const fetchShowsByMovie = createAsyncThunk('shows/fetchShowsByMovie', async (movieId) => {
  const res = await axios.get(`/shows/movie/${movieId}`)
  // backend may return res.data or { data: [...] }
  return res.data.data || res.data
})

export const createShowAsync = createAsyncThunk('shows/createShow', async (show) => {
  const res = await axios.post('/shows', show)
  return res.data
})

export const updateShowAsync = createAsyncThunk('shows/updateShow', async ({ id, show }) => {
  const res = await axios.put(`/shows/${id}`, show)
  return res.data
})

export const deleteShowAsync = createAsyncThunk('shows/deleteShow', async (id) => {
  await axios.delete(`/shows/${id}`)
  return id
})

const showsSlice = createSlice({
  name: 'shows',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchShows.pending, (state) => { state.status = 'loading' })
      .addCase(fetchShows.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload })
      .addCase(fetchShows.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })

      .addCase(fetchShowsByMovie.pending, (state) => { state.status = 'loading' })
      .addCase(fetchShowsByMovie.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload })
      .addCase(fetchShowsByMovie.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })

      .addCase(createShowAsync.fulfilled, (state, action) => { state.list.push(action.payload) })

      .addCase(updateShowAsync.fulfilled, (state, action) => {
        const idx = state.list.findIndex(s => s._id === action.payload._id)
        if (idx >= 0) state.list[idx] = action.payload
      })

      .addCase(deleteShowAsync.fulfilled, (state, action) => {
        state.list = state.list.filter(s => s._id !== action.payload)
      })
  },
})

export default showsSlice.reducer
