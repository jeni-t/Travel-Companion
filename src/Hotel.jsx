import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Hotel() {
  const { city } = useParams(); // URL param (optional)
  const [hotels, setHotels] = useState([]);
  const [searchCity, setSearchCity] = useState(city || "Madurai"); // default
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch hotels API
  const fetchHotels = async () => {
    if (!searchCity) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://travel-advisor.p.rapidapi.com/locations/search?query=${searchCity}&lang=en_US`,
        {
          method: "GET",
          headers: {
            "X-RapidAPI-Key":
              "411ee825a7msh3a8ed732e371189p1010b2jsndd91d82558b8",
            "X-RapidAPI-Host": "travel-advisor.p.rapidapi.com",
          },
        }
      );

      const data = await response.json();

      const hotelData = data.data
        ?.filter((item) => item.result_type === "lodging")
        ?.map((item) => ({
          title: item.result_object.name,
          category: item.result_object.category?.name,
          image: item.result_object.photo?.images?.medium?.url,
          location: item.result_object.location_string,
        }));

      setHotels(hotelData || []);
    } catch (error) {
      console.error("Error fetching hotels:", error);
    }
    setLoading(false);
  };

  // When URL param changes
  useEffect(() => {
    if (city) {
      setSearchCity(city);
      fetchHotels();
    }
  }, [city]);

  // Load default hotels when opening /hotel
  useEffect(() => {
    if (!city) {
      fetchHotels();
    }
  }, []);

  return (
    <div className="p-4">

      {/* 🔍 SEARCH BAR */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search city (ex: Madurai, Chennai...)"
          className="border p-3 rounded-lg w-full text-gray-700 shadow"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        />
        <button
          onClick={fetchHotels}
          className="bg-blue-900 text-white px-5 py-3 rounded-lg ml-3 hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center mt-10">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* HOTEL CARDS */}
      {!loading && hotels.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {hotels.map((hotel, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <img
                className="w-full h-56 object-cover"
                src={hotel.image}
                alt={hotel.title}
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 text-left">
                  <h2 className="text-lg font-bold text-gray-800">
                    {hotel.title}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {hotel.location}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    {hotel.category}
                  </p>
                  <p className="text-yellow-600 font-semibold mt-2">⭐ 5.0</p>
                </div>

                <button
                  className="bg-blue-900 text-white h-10 w-24 my-8 mx-10 rounded-md hover:bg-blue-700"
                  onClick={() => navigate("/booknow")}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* If no hotels */}
      {!loading && hotels.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No hotels found for "{searchCity}"
        </p>
      )}
    </div>
  );
}
