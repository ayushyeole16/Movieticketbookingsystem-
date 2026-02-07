import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from '../../api/axios'

const initialState = {
  list: [],
  status: 'idle',
  error: null,
}

export const fetchMovies = createAsyncThunk('movies/fetchMovies', async () => {
  const res = await axios.get('/movies')
  return res.data
})

export const createMovieAsync = createAsyncThunk('movies/createMovie', async (movie) => {
  const res = await axios.post('/movies', movie)
  // backend returns { message, movie }
  return res.data.movie || res.data
})

export const updateMovieAsync = createAsyncThunk('movies/updateMovie', async ({ id, movie }) => {
  const res = await axios.put(`/movies/${id}`, movie)
  return res.data
})

export const deleteMovieAsync = createAsyncThunk('movies/deleteMovie', async (id) => {
  await axios.delete(`/movies/${id}`)
  return id
})

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => { state.status = 'loading' })
      .addCase(fetchMovies.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload })
      .addCase(fetchMovies.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })

      .addCase(createMovieAsync.fulfilled, (state, action) => { state.list.push(action.payload) })

      .addCase(updateMovieAsync.fulfilled, (state, action) => {
        const idx = state.list.findIndex(m => m._id === action.payload._id)
        if (idx >= 0) state.list[idx] = action.payload
      })

      .addCase(deleteMovieAsync.fulfilled, (state, action) => {
        state.list = state.list.filter(m => m._id !== action.payload)
      })
  },
})

export default moviesSlice.reducer
