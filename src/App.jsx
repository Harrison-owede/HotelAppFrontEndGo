import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import ManageRooms from "./pages/ManageRooms";
import Bookings from "./pages/Bookings";
import NavBar from "./components/NavBar";
import UserDashboard from "./pages/UserDashboard";

function App() {
  return (
    <Router>
      <NavBar/>
      <div className="bg-gray-50 min-h-screen text-gray-800 font-sans">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/admin/rooms" element={<ManageRooms />} />
          <Route path="/admin/bookings" element={<Bookings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
