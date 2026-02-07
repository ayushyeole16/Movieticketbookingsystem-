import { useEffect, useState } from "react";
import axiosInstance from "../../api/axios";
 
const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const res = await axiosInstance.get("/bookings/my");
        console.log("MY BOOKINGS RESPONSE",res.data);
        setBookings(res.data); // IMPORTANT
      } catch (error) {
        console.error("Failed to fetch bookings", error);
      } finally {
        setLoading(false);
      }
    };
 
    fetchMyBookings();
  }, []);
 
  if (loading) {
    return <p className="text-center mt-6">Loading your bookings...</p>;
  }
 
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
 
      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="border rounded p-4 shadow"
            >
              <p><b>Movie:</b> {booking.show?.movie?.title}</p>
              <p><b>Theatre:</b> {booking.show?.theatre}</p>
              <p><b>Date:</b> {booking.show?.showDate ? new Date(booking.show.showDate).toLocaleDateString() : 'N/A'}</p>
              <p><b>Time:</b> {booking.show?.showTime}</p>
              <p><b>Seats:</b> {booking.seats?.join(", ")}</p>
              <p><b>Total Price:</b> ₹{booking.totalAmount}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
 
export default MyBookings;
 