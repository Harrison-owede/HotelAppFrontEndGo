import { useState } from "react";
import axios from "axios";
import { Link , useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/login",
        { email, password },
        {
          withCredentials: true, // 👈 allow cookies to be sent & stored
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setMessage("Login successful ✅");
      console.log("Response:", res.data);

        // 👇 Decide where to go based on role
        if (res.data.role === "admin") {
            navigate("/admin-dashboard");
          } else {
            navigate("/user-dashboard");
          }

    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed ❌");
      console.error("Error:", err.response || err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl w-96 p-8">
        <h2 className="text-2xl font-bold text-center text-lightBlue-500 mb-6">
          Login
        </h2>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {/* 👇 Explicit login button */}
          <button
            onClick={handleLogin}
            className="w-full bg-blue-300 text-white py-2 rounded-lg hover:bg-lightBlue-600"
          >
            Login
          </button>
        </div>
        {message && (
          <p className="mt-4 text-center text-sm text-red-500">{message}</p>
        )}
        <p className="text-sm text-center mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-lightBlue-500">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}
