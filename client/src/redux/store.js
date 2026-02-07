import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import moviesReducer from './slices/moviesSlice'
import bookingsReducer from './slices/bookingsSlice'
import showsReducer from './slices/showsSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    movies: moviesReducer,
    bookings: bookingsReducer,
    shows: showsReducer,
  },
})

export default store
