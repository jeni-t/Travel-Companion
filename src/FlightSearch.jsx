import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import regsiter from "../public/travel_register.jpg"

const FlightSearch = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    travelClass: "ECONOMY",
    adults: 1,
  });

  const [flights, setFlights] = useState([]);
  const [seatMap, setSeatMap] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getIataCode = async (city) => {
    const res = await axios.get(`http://localhost:5000/api/iata?city=${city}`);
    return res.data.iataCode;
  };

  const searchFlights = async () => {
    try {
      const originCode = await getIataCode(form.from);
      const destCode = await getIataCode(form.to);

      const res = await axios.get("http://localhost:5000/api/flights", {
        params: {
          origin: originCode,
          destination: destCode,
          date: form.date,
          adults: form.adults,
          travelClass: form.travelClass,
        },
      });

      setFlights(res.data);
      setSeatMap(null);
      setSelectedSeat(null);
      setMessage("");
    } catch (err) {
      console.error("❌ Error fetching flights:", err.message);
      setMessage("Failed to fetch flights.");
    }
  };

  const fetchSeats = async (flight) => {
    const flightNumber =
      flight.itineraries[0].segments[0].carrierCode +
      flight.itineraries[0].segments[0].number;

    try {
      const res = await axios.post("http://localhost:5000/api/seats", {
        flightNumber,
        departureDate: form.date,
        cabinClass: form.travelClass,
      });

      setSeatMap(res.data);
      setSelectedSeat(null);
      setMessage("");
    } catch (err) {
      console.error("❌ Seat fetch error:", err.message);
      setMessage("❌ Failed to load seats");
    }
  };

  const handleSeatSelect = (seat) => {
    if (!seat.available) return;
    setSelectedSeat(seat.seatNumber);
   // setMessage(`✅ Seat ${seat.seatNumber} selected. Booking confirmed.`);
    setMessage(`✅ Booking confirmed.`);
  };

  const handleSubmit = async(e)=>{
    e.preventDefault()
    
    try{
      const response = await fetch("http://localhost:5000/api/flightbooking/flightdetails",{
        method:"POST",
        headers:{
           "Content-Type": "application/json",
        },
         body: JSON.stringify(form),
      })
      const result = await response.json();
      if (response.ok) {
        alert("Booking submitted successfully!");
        console.log("Booking saved:", result);
      } else {
        alert("Booking failed: " + result.error);
      }
    }catch(err){
      alert("Something went wrong!");
      console.error(err);
    }
  }
 return (
  <>
  <img src={regsiter} className="w-full h-screen object-cover opacity-60"/>
  <div className="absolute inset-0 bg-slate-900 max-w-4xl mx-auto p-6 shadow-lg rounded-lg my-34">
    <h2 className="text-3xl font-bold text-blue-700 mb-6">Search Flights</h2>

    {/* Search Form */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      <input
        name="from"
        placeholder="From"
        onChange={handleInputChange}
        value={form.from}
        className="p-3 border rounded shadow-sm bg-white"
      />
      <input
        name="to"
        placeholder="To"
        onChange={handleInputChange}
        value={form.to}
        className="p-3 border rounded shadow-sm bg-white"
      />
      <input
        name="date"
        type="date"
        onChange={handleInputChange}
        value={form.date}
        className="p-3 border rounded shadow-sm bg-white"
      />
      <select
        name="travelClass"
        onChange={handleInputChange}
        value={form.travelClass}
        className="p-3 border rounded shadow-sm bg-white"
      >
        <option value="ECONOMY">Economy</option>
        <option value="BUSINESS">Business</option>
      </select>
      <input
        name="adults"
        type="number"
        min={1}
        onChange={handleInputChange}
        value={form.adults}
        className="p-3 border rounded shadow-sm bg-white"
      />
      <button
        onClick={searchFlights}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow mt-2"
      >
        Search
      </button>
    </div>

    {/* Flights List */}
    {flights.length > 0 && (
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-800">Available Flights:</h3>
        <ul className="space-y-4">
          {flights.map((flight, index) => (
            <li
              key={index}
              className="p-4 border border-gray-200 rounded-lg bg-gray-50 shadow-sm"
            >
              <p className="text-lg font-medium">
                ✈️ {flight.itineraries[0].segments[0].departure.iataCode} →{" "}
                {flight.itineraries[0].segments[0].arrival.iataCode}
              </p>
              <p className="text-sm text-gray-600">
                📅 {flight.itineraries[0].segments[0].departure.at}
              </p>
              <p className="text-green-600 font-semibold mt-1">
                💰 {flight.price?.total ? `₹${parseFloat(flight.price.total)} INR` : "N/A"}
              </p>
              <button
                onClick={() => fetchSeats(flight)}
                className="mt-2 bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded"
              >
                View Seats
              </button>
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Seat Map */}
    {seatMap?.seats && (
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">🪑 Select a Seat</h3>
        <div className="flex flex-wrap gap-3">
          {seatMap.seats.map((seat) => (
            <button
              key={seat.seatNumber}
              onClick={() => handleSeatSelect(seat)}
              disabled={!seat.available}
              className={`px-4 py-2 rounded text-white font-semibold shadow
                ${
                  !seat.available
                    ? "bg-gray-400 cursor-not-allowed"
                    : selectedSeat === seat.seatNumber
                    ? "bg-blue-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
            >
              {seat.seatNumber}
            </button>
          ))}
        </div>
      </div>
    )}

    {/* Message and Book Button */}
    {message && (
      <div className="mt-6 bg-blue-100 border border-blue-300 text-blue-800 p-4 rounded">
        <p className="mb-4 font-medium">{message}</p>
        <button
          onClick={() => navigate("/flightpayment")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
        >
          Book Now
        </button>
      </div>
    )}
  </div>
</>
);

};

export default FlightSearch;
