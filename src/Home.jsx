import { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [isMobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-[#050B24]">

      {/* ---------------- NAVBAR ---------------- */}
      <header className="fixed top-0 left-0 w-full z-50">
        <nav className="bg-black/50 backdrop-blur-xl text-white px-8 py-4 flex justify-between items-center shadow-lg">
          <div className="flex items-center space-x-2 font-bold text-2xl">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-yellow-400 to-green-600" />
            <span>Trip Explore</span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 font-medium text-lg">
            <li><Link className="hover:text-yellow-400" to="/">HOME</Link></li>
            <li><Link className="hover:text-yellow-400" to="/place">PLACES</Link></li>
            <li><Link className="hover:text-yellow-400" to="/flightseats">FLIGHT BOOKING</Link></li>
            <li><Link className="hover:text-yellow-400" to="/hotel">HOTELS</Link></li>
            <li><Link className="hover:text-yellow-400" to="/contact">CONTACT</Link></li>
          </ul>

          {/* Mobile Menu Button */}
          <div
            className="md:hidden cursor-pointer text-3xl"
            onClick={() => setMobileMenu(!isMobileMenu)}
          >
            ☰
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {isMobileMenu && (
          <div className="md:hidden bg-black/80 text-white p-4 space-y-4 text-center">
            <Link to="/" className="block">HOME</Link>
            <Link to="/place" className="block">PLACES</Link>
            <Link to="/flightseats" className="block">FLIGHT BOOKING</Link>
            <Link to="/hotel" className="block">HOTELS</Link>
            <Link to="/contact" className="block">CONTACT</Link>
          </div>
        )}
      </header>

      {/* ---------------- HERO SECTION ---------------- */}
      <div
        className="relative h-[550px] bg-cover bg-center flex flex-col justify-center items-center text-white pt-24"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')`,
        }}
      >
        <div className="bg-black/40 p-8 rounded-xl backdrop-blur-md text-center max-w-2xl">
          <h1 className="text-5xl font-bold drop-shadow-lg">Explore The World</h1>
          <p className="text-lg mt-3 opacity-90">
            Find flights, hotels and unique places for your perfect trip.
          </p>
        </div>

        {/* Search Box */}
        <div className="mt-6 bg-white/20 backdrop-blur-xl p-5 rounded-2xl flex gap-4 w-[90%] max-w-3xl">
          <input
            className="flex-1 p-3 rounded-lg bg-white/80 text-black outline-none"
            placeholder="Search destination..."
          />
          <button className="px-6 bg-yellow-400 text-black font-bold rounded-lg">
            Search
          </button>
        </div>
      </div>

      {/* ---------------- FEATURE SECTIONS ---------------- */}
      <div className="px-8 py-16 text-white">

        {/* Section title */}
        <h2 className="text-3xl font-bold mb-8 text-center">
          Popular Categories
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Places Card */}
          <Link to="/place">
            <div className="glass p-6 rounded-xl hover:scale-105 transition duration-300 cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                className="rounded-xl h-48 w-full object-cover"
                alt=""
              />
              <h3 className="text-2xl font-semibold mt-4">Beautiful Places</h3>
              <p className="opacity-80 mt-2">Discover top destinations.</p>
            </div>
          </Link>

          {/* Flights Card */}
          <Link to="/flightseats">
            <div className="glass p-6 rounded-xl hover:scale-105 transition duration-300 cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1529074963764-98f45c47344b"
                className="rounded-xl h-48 w-full object-cover"
                alt=""
              />
              <h3 className="text-2xl font-semibold mt-4">Flight Booking</h3>
              <p className="opacity-80 mt-2">Book national & international flights.</p>
            </div>
          </Link>

          {/* Hotels Card */}
          <Link to="/hotel">
            <div className="glass p-6 rounded-xl hover:scale-105 transition duration-300 cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
                className="rounded-xl h-48 w-full object-cover"
                alt=""
              />
              <h3 className="text-2xl font-semibold mt-4">Luxury Hotels</h3>
              <p className="opacity-80 mt-2">Stay at premium hotels worldwide.</p>
            </div>
          </Link>

        </div>
      </div>

      {/* ---------------- FOOTER ---------------- */}
      {/* <footer className="bg-black/60 text-white text-center py-6 mt-10">
        © 2025 Travelista — All Rights Reserved
      </footer> */}
    </div>
  );
}
