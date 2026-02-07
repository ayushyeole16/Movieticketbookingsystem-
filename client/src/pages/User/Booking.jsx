import { useState } from "react";
import api from "../../api/axios";
import { useParams } from "react-router-dom";
 
function Booking() {
  const { showId } = useParams();
  const [seats, setSeats] = useState("");
 
  const book = async () => {
    await api.post("/bookings", {
      showId,
      seats: seats.split(",").map(Number),
      totalAmount: 500,
    });
    alert("Booking successful");
  };
 
  return (
    <div>
      <h2>Book Ticket</h2>
      <input
        placeholder="Seats (1,2,3)"
        onChange={(e) => setSeats(e.target.value)}
      />
      <button onClick={book}>Confirm</button>
    </div>
  );
}
 
export default Booking;

 
 
 