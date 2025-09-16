import { useState } from "react";
import axios from "axios";
import { Link, useNavigate  } from "react-router-dom";


export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/register",
        { username, email, password },
        {
          withCredentials: true, // 👈 if backend sets a cookie
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setMessage("Signup successful ✅ Redirecting to login...");
      console.log(res.data);

      setTimeout(() => {
        navigate("/login"); // 👈 go to login
      }, 1000);

    } catch (err) {
      setMessage(err.response?.data?.message || "Signup failed ❌");
      console.error("Error:", err.response || err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl w-96 p-8">
        <h2 className="text-2xl font-bold text-center text-blue-500 mb-6">
          Signup
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full px-4 py-2 border rounded-lg"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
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

          {/* 👇 Explicit signup button */}
          <button
            onClick={handleSignup}
            className="w-full bg-blue-300 text-white py-2 rounded-lg hover:bg-lightBlue-600"
          >
            Signup
          </button>
        </div>

        {message && (
          <p className="mt-4 text-center text-sm text-red-500">{message}</p>
        )}

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-lightBlue-500">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
