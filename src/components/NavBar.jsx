import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-lightBlue-500 text-white px-6 py-4 flex justify-between shadow-md">
      <h1 className="text-xl font-bold text-blue-500">ManDem FC</h1>
      <div className="space-x-6 text-blue-600">
        <Link to="/" className="hover:text-gray-400">
          Home
        </Link>
        <Link to="/login" className="hover:text-gray-400">
          Login
        </Link>
        <Link to="/signup" className="hover:text-gray-400">
          Signup
        </Link>
        {/* 👇 Send Admin to login page */}
        <Link to="/login" className="hover:text-gray-400">
          Admin
        </Link>
      </div>
    </nav>
  );
}

