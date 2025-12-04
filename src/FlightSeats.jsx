import React, { useState } from "react";
import axios from "axios";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";

export default function FlightSeats() {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    travelClass: "ECONOMY",
    adults: 1,
    name: "",
    email: "",
    phone: "",
    paymentMethod: "",
  });

  const [flights, setFlights] = useState([]);
  const [seatMap, setSeatMap] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState("");
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  /* ------------------- GET IATA CODE ------------------- */
  const getIata = async (city) => {
    const res = await axios.get(`https://travel-companion-backend-vvy1.onrender.com/api/iata?city=${city}`);
    return res.data.iataCode;
  };

  /* ------------------- SEARCH FLIGHTS ------------------- */
  const searchFlights = async (e) => {
    e.preventDefault();

    try {
      const origin = await getIata(form.from);
      const dest = await getIata(form.to);

      const res = await axios.get("https://travel-companion-backend-vvy1.onrender.com/api/flights", {
        params: {
          origin,
          destination: dest,
          date: form.date,
          adults: form.adults,
          travelClass: form.travelClass,
        },
      });

      setFlights(res.data);
      setSeatMap(null);
      setSelectedFlight(null);
    } catch (err) {
      console.log(err);
      setMessage("❌ Failed to load flights");
    }
  };

  /* ------------------- FETCH SEATS ------------------- */
  const fetchSeats = async (flight) => {
    try {
      setSelectedFlight(flight);

      const segment = flight.itineraries[0].segments[0];
      const flightNumber = segment.carrierCode + segment.number;

      const res = await axios.post("https://travel-companion-backend-vvy1.onrender.com/api/seats", {
        flightNumber,
        departureDate: form.date,
        cabinClass: form.travelClass,
      });

      setSeatMap(res.data);
    } catch (e) {
      console.log("Seat map error:", e);
    }
  };

  const handleSeatSelect = (seat) => {
    if (!seat.available) return;
    setSelectedSeat(seat.seatNumber);
  };

  /* ------------------- STRIPE PAYMENT ------------------- */
  const createPaymentIntent = async (amount) => {
    const res = await axios.post(
      "https://travel-companion-backend-vvy1.onrender.com/api/payments/create-payment-intent",
      { amount }
    );
    setClientSecret(res.data.clientSecret);
    return res.data.clientSecret;
  };

  /* ------------------- BOOKING ------------------- */
  const handleBooking = async () => {
    if (!selectedFlight) return alert("Select a flight first!");
    if (!selectedSeat) return alert("Select a seat first!");

    const total = selectedFlight.price.total;
    const secret = await createPaymentIntent(total);

    const card = elements.getElement(CardElement);
    if (!card) {
      alert("CardElement not loaded");
      return;
    }

    const result = await stripe.confirmCardPayment(secret, {
      payment_method: { card },
    });

    if (result.error) {
      alert(result.error.message);
      return;
    }

    const segment = selectedFlight.itineraries[0].segments[0];

    const bookingData = {
      ...form,
      amount: total,
      seat: selectedSeat,
      time: segment.departure.at,
      from: form.from,
      to: form.to,
    };

    await axios.post(
      "https://travel-companion-backend-vvy1.onrender.com/api/flightbooking/book",
      bookingData
    );

    alert("Booking Successful! Email + SMS Sent.");
    navigate("/flightbookinghistory");
  };

  /* ------------------------------------------------------------ */

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://productimages.withfloats.com/serviceimages/tile/66e04db7fb564407d5b4b299Flight-Tickets-Rule')",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-3xl mx-auto p-6 pt-12">
        <div className="glass p-6 rounded-2xl shadow-xl text-white">

          <h1 className="text-3xl font-bold text-center mb-4">
            ✈ Real-Time Flight Search
          </h1>

          {/* SEARCH FORM */}
          <form onSubmit={searchFlights} className="grid gap-4">
            <div className="grid grid-cols-2 gap-3">
              <input name="from" placeholder="From City" className="input" onChange={handleChange} />
              <input name="to" placeholder="To City" className="input" onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input type="date" name="date" className="input" onChange={handleChange} />
              <select name="travelClass" className="input" onChange={handleChange}>
                <option value="ECONOMY">Economy</option>
                <option value="BUSINESS">Business</option>
              </select>
            </div>

            <input
              type="number"
              name="adults"
              min="1"
              className="input"
              onChange={handleChange}
              placeholder="Adults"
            />

            <button className="bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-700">
              Search Flights
            </button>
          </form>

          {message && <p className="mt-3 text-red-300">{message}</p>}

          {/* FLIGHT RESULTS */}
          <div className="mt-6 space-y-4">
            {flights.map((f, i) => (
              <div key={i} className="p-4 border rounded-lg bg-white/40 text-black">
                <p className="font-semibold">
                  {f.itineraries[0].segments[0].departure.iataCode} →{" "}
                  {f.itineraries[0].segments[0].arrival.iataCode}
                </p>
                <p>🕒 {f.itineraries[0].segments[0].departure.at}</p>

                <p className="text-xl font-bold text-green-700">
                  ₹{parseFloat(f.price.total)}
                </p>

                <button
                  onClick={() => fetchSeats(f)}
                  className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg"
                >
                  View Seats
                </button>
              </div>
            ))}
          </div>

          {/* SEAT MAP */}
          {seatMap && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-3">🪑 Select Seat</h2>

              <div className="grid grid-cols-5 gap-3">
                {seatMap.seats.map((s) => (
                  <button
                    key={s.seatNumber}
                    disabled={!s.available}
                    onClick={() => handleSeatSelect(s)}
                    className={`py-2 rounded ${
                      s.available
                        ? selectedSeat === s.seatNumber
                          ? "bg-blue-600 text-white"
                          : "bg-green-500 text-white"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {s.seatNumber}
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-white/40 rounded-xl text-black">
                <h3 className="text-lg font-bold mb-3">Passenger Details</h3>

                <input name="name" className="input mb-2" placeholder="Full Name" onChange={handleChange} />
                <input name="email" className="input mb-2" placeholder="Email" onChange={handleChange} />
                <input name="phone" className="input mb-3" placeholder="Phone" onChange={handleChange} />

                <select name="paymentMethod" className="input" onChange={handleChange}>
                  <option value="">Select Payment Method</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Debit Card">Debit Card</option>
                </select>

                {(form.paymentMethod === "Credit Card" ||
                  form.paymentMethod === "Debit Card") && (
                  <div className="border p-3 rounded mt-3 bg-white">
                    <CardElement />
                  </div>
                )}

                <button
                  onClick={handleBooking}
                  className="w-full bg-blue-700 mt-4 text-white py-2 rounded-lg"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
