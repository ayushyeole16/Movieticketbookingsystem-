const express = require("express");
const router = express.Router();
const {
  revenueByDate,
  bookingsByMovie,
  totalTickets,
} = require("../Controllers/dashboard.controller");
const { protect, adminOnly } = require("../middleware/auth.middleware");
 
router.get("/revenue", protect, adminOnly, revenueByDate);
router.get("/movie-bookings", protect, adminOnly, bookingsByMovie);
router.get("/tickets", protect, adminOnly, totalTickets);
 
module.exports = router;
 