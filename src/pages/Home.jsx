import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-lightBlue-500 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            alt="Luxury Hotel"
            className="w-full h-full object-cover opacity-80"
          />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Welcome to Mandem Hotel
          </h1>
          <p className="text-lg mb-6 max-w-xl">
            Experience world-class luxury, comfort, and elegance at our hotel.
            Book your stay with us and enjoy unforgettable moments.
          </p>
          <div className="space-x-4">
            <Link
              to="/signup"
              className="bg-white text-blue-500 px-6 py-3 rounded-xl font-semibold shadow hover:bg-blue-100 transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-blue-600 px-6 py-3 rounded-xl font-semibold shadow hover:bg-gray-100 hover:text-blue-400 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Rooms Showcase */}
      <section className="py-16 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Our Luxury Rooms
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
          {[
            {
              img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww",
              title: "Deluxe Room",
              desc: "Spacious, modern design with city views.",
            },
            {
              img: "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvdGVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D",
              title: "Suite",
              desc: "Elegant suite with luxury amenities.",
            },
            {
              img: "https://plus.unsplash.com/premium_photo-1661879252375-7c1db1932572?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvdGVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D",
              title: "Presidential Room",
              desc: "Ultimate luxury and comfort with private lounge.",
            },
          ].map((room, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={room.img}
                alt={room.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {room.title}
                </h3>
                <p className="text-gray-600 mb-4">{room.desc}</p>
                <Link
                  to="/login"
                  className="inline-block bg-lightBlue-500 text-white px-4 py-2 rounded-lg hover:bg-lightBlue-600 transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-lightBlue-500 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} Paradise Hotel. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
