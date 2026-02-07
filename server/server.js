const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/Config/db.config");
 
dotenv.config();
connectDB();
 
const app = express();
 
app.use(cors());
app.use(express.json());

const authRoutes = require("./src/routes/auth.routes");
app.use("/api/auth",authRoutes);

const movieRoutes = require("./src/routes/movie.routes");
app.use("/api/movies", movieRoutes);
const showRoutes = require("./src/routes/show.routes");
app.use("/api/shows", showRoutes);
const bookingRoutes = require("./src/routes/booking.routes");
app.use("/api/bookings",bookingRoutes);
const dashboardRoutes = require("./src/routes/dashboard.routes");
app.use("/api/dashboard",dashboardRoutes);
const userRoutes = require("./src/routes/user.routes");
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Movie Ticket Booking API running");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
 