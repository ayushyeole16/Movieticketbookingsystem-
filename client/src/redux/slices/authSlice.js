
// import { createSlice } from "@reduxjs/toolkit";
 
// const token = localStorage.getItem("token");
// const role = localStorage.getItem("role");
 
// const initialState = {
//   token: token || null,
//   role: role || null,
//   isLoggedIn: !!token,
// };
 
// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     loginSuccess: (state, action) => {
//       state.token = action.payload.token;
//       state.role = action.payload.role;
//       state.isLoggedIn = true;
 
//       localStorage.setItem("token", action.payload.token);
//       localStorage.setItem("role", action.payload.role);
//     },
//     logout: (state) => {
//       state.token = null;
//       state.role = null;
//       state.isLoggedIn = false;
 
//       localStorage.removeItem("token");
//       localStorage.removeItem("role");
//     },
//   },
// });
 
// export const { loginSuccess, logout } = authSlice.actions;
// export default authSlice.reducer;
// import { createSlice } from "@reduxjs/toolkit";
 
// const initialState = {
//   token: localStorage.getItem("token") || null,
//   role: localStorage.getItem("role") || null,
//   user: null,
// };
 
// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     loginSuccess: (state, action) => {
//       state.token = action.payload.token;
//       state.role = action.payload.role;
//       localStorage.setItem("token", action.payload.token);
//       localStorage.setItem("role", action.payload.role);
//     },
//     logout: (state) => {
//       state.token = null;
//       state.role = null;
//       localStorage.removeItem("token");
//       localStorage.removeItem("role");
//     },
//   },
// });
 
// export const { loginSuccess, logout } = authSlice.actions;
// export default authSlice.reducer;
 
import { createSlice } from "@reduxjs/toolkit";
 
const initialState = {
  token: localStorage.getItem("token") || null,
  role: localStorage.getItem("role") || null,
  user: null,
};
 
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.role = action.payload.role;
 
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("role", action.payload.role);
    },
 
    logout: (state) => {
      state.token = null;
      state.role = null;
      state.user = null;
 
      localStorage.removeItem("token");
      localStorage.removeItem("role");
    },
  },
});
 
export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
 
