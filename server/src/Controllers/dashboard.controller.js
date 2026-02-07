const Booking = require("../models/Booking");
const Show = require("../models/Show");
 
exports.revenueByDate = async (req, res) => {
  const data = await Booking.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        total: { $sum: "$totalAmount" },
      },
    },
    { $sort: { _id: 1 } },
  ]);
 
  res.json(data);
};
 
exports.bookingsByMovie = async (req, res) => {
  const data = await Booking.aggregate([
    {
      $lookup: {
        from: "shows",
        localField: "show",
        foreignField: "_id",
        as: "show",
      },
    },
    { $unwind: "$show" },
    {
      $lookup: {
        from: "movies",
        localField: "show.movie",
        foreignField: "_id",
        as: "movie",
      },
    },
    { $unwind: "$movie" },
    {
      $group: {
        _id: "$movie.title",
        bookings: { $sum: 1 },
      },
    },
  ]);
 
  res.json(data);
};
 
exports.totalTickets = async (req, res) => {
  const result = await Booking.aggregate([
    { $unwind: "$seats" },
    { $count: "totalTickets" },
  ]);
 
  res.json(result[0] || { totalTickets: 0 });
};
 