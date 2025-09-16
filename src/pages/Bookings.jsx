import { useEffect, useState } from "react";
import axios from "axios";

export default function Bookings() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchRoomsAndBookings = async () => {
      try {
        const resRooms = await axios.get("http://localhost:5000/api/rooms");
        setRooms(resRooms.data);

        const resBookings = await axios.get("http://localhost:5000/api/bookings");
        setBookings(resBookings.data);
      } catch (err) {
        console.error("Error fetching data", err);
      }
    };
    fetchRoomsAndBookings();
  }, []);

  const bookRoom = async (roomId) => {
    try {
      const res = await axios.post("http://localhost:5000/api/bookings", {
        roomId,
        userId: "USER_ID_HERE", // replace with logged-in user id
      });
      setBookings([...bookings, res.data]);
    } catch (err) {
      console.error("Error booking room", err);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-lightBlue-500 mb-4">Available Rooms</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rooms.map((room) => (
          <div key={room._id} className="bg-white shadow rounded-lg p-4">
            <h3 className="font-bold text-lg">{room.name}</h3>
            <button
              onClick={() => bookRoom(room._id)}
              className="mt-2 bg-lightBlue-500 text-white px-4 py-2 rounded hover:bg-lightBlue-600"
            >
              Book Room
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-lightBlue-500 mt-8 mb-4">My Bookings</h2>
      <ul className="space-y-2">
        {bookings.map((booking) => (
          <li key={booking._id} className="bg-gray-100 p-3 rounded shadow">
            Room: {booking.roomId?.name || booking.roomId}
          </li>
        ))}
      </ul>
    </div>
  );
}
