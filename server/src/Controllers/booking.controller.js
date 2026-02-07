
const Booking = require("../models/Booking");
const Show = require("../models/Show");
 

// Book a ticket
exports.bookTicket = async (req, res) => {
  try {
    const { showId, seats, totalAmount } = req.body;
 
    // 1. Find the show
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }
 
    // 2. Check if seats are already booked
    const bookedSeats = show.bookedSeats || [];
    const conflicts = seats.filter(seat => bookedSeats.includes(seat));
    if (conflicts.length > 0) {
      return res.status(400).json({
        message: `Seats already booked: ${conflicts.join(", ")}`
      });
    }
 
    // 3. Add new seats to bookedSeats array of show
    show.bookedSeats.push(...seats);
    await show.save();
 
    // 4. Create the booking
    const booking = await Booking.create({
      user: req.user.id,
      show: showId,
      movie: show.movie,      // <- IMPORTANT: include movie
      seats,
      totalAmount
    });
 
    res.status(201).json(booking);
 
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error booking ticket", error: error.message });
  }
};
 

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()   
      .populate("user", "name email")
      .populate({
        path: "show",
        populate: {
          path: "movie",
          select: "title"
        }
      })
      .sort({ createdAt: -1 });
 
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Booking fetch error:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};
 
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate({
        path: "show",
        populate: {
          path: "movie",
          select: "title"
        }
      })
      .sort({ createdAt: -1 });
 
    res.status(200).json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch user bookings" });
  }
};

// Admin - Get bookings for a specific user
exports.getBookingsByUser = async (req, res) => {
  try {
    const userId = req.params.userId
    const bookings = await Booking.find({ user: userId })
      .populate('user', 'name email')
      .populate({ path: 'show', populate: { path: 'movie', select: 'title' } })
      .sort({ createdAt: -1 })

    res.status(200).json(bookings)
  } catch (err) {
    console.error('Get bookings by user error:', err)
    res.status(500).json({ message: 'Failed to fetch bookings for user' })
  }
}

// Admin – delete a booking and free seats on the show
exports.deleteBooking = async (req, res) => {
  try {
    const bookingId = req.params.id
    const booking = await Booking.findById(bookingId)
    if (!booking) return res.status(404).json({ message: 'Booking not found' })

    // remove seats from show's bookedSeats
    const show = await Show.findById(booking.show)
    if (show) {
      const seatsToRemove = new Set(booking.seats || [])
      show.bookedSeats = (show.bookedSeats || []).filter(s => !seatsToRemove.has(s))
      await show.save()
    }

    await Booking.findByIdAndDelete(bookingId)
    res.status(200).json({ message: 'Booking deleted' })
  } catch (err) {
    console.error('Delete booking error:', err)
    res.status(500).json({ message: 'Failed to delete booking' })
  }
}
 
 