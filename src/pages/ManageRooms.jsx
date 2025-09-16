import { useState } from "react";

export default function ManageRooms() {
  const [rooms, setRooms] = useState([]);

  const addRoom = () => {
    const newRoom = { id: Date.now(), name: `Room ${rooms.length + 1}` };
    setRooms([...rooms, newRoom]);
  };

  const deleteRoom = (id) => {
    setRooms(rooms.filter((room) => room.id !== id));
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-lightBlue-500 mb-4">Manage Rooms</h2>
      <button onClick={addRoom} className="bg-lightBlue-500 text-white px-4 py-2 rounded-lg mb-4 hover:bg-lightBlue-600">
        Add Room
      </button>
      <ul className="space-y-2">
        {rooms.map((room) => (
          <li key={room.id} className="flex justify-between items-center bg-white shadow p-4 rounded-lg">
            <span>{room.name}</span>
            <button onClick={() => deleteRoom(room.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
