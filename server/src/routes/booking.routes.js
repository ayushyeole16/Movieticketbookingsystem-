
const express = require("express");
const router = express.Router();
const { bookTicket, getAllBookings,getMyBookings } = require("../Controllers/booking.controller");
const { getBookingsByUser } = require("../Controllers/booking.controller");
const { protect, adminOnly } = require("../middleware/auth.middleware");
const Booking = require("../models/Booking");
// User books a ticket
router.post("/", protect, bookTicket);
 
// Admin fetch all bookings
router.get("/all", protect, adminOnly, getAllBookings);
// Admin delete booking
router.delete('/:id', protect, adminOnly, require('../Controllers/booking.controller').deleteBooking);

//GET logged-in user's bookings
router.get("/my", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate({
        path: "show",
        populate: {
          path: "movie theatre", // movie & theatre come from Show
        },
      })
      .sort({ createdAt: -1 });
 
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Booking fetch error:", error);
    res.status(500).json({ message: "Failed to fetch user bookings" });
  }
});

router.get("/my",protect,getMyBookings);

// Admin - bookings for a specific user
router.get('/user/:userId', protect, adminOnly, getBookingsByUser);
 
 
module.exports = router;
 