import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-lightBlue-500 text-blue-400 p-6">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col space-y-4">
          <Link to="/admin/rooms" className="hover:bg-lightBlue-600 p-2 rounded">Manage Rooms</Link>
          <Link to="/admin/bookings" className="hover:bg-lightBlue-600 p-2 rounded">Bookings</Link>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-gray-100">
        <h1 className="text-3xl font-bold text-gray-800">Welcome Admin</h1>
        <p className="mt-4 text-gray-600">Use the sidebar to manage rooms and track bookings.</p>
      </main>
    </div>
  );
}
