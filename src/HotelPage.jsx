import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function HotelPage() {
  const { city } = useParams(); // ex: madurai
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const formattedCity = city.charAt(0).toUpperCase() + city.slice(1);

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://travel-advisor.p.rapidapi.com/locations/search?query=${formattedCity}&lang=en_US`,
        {
          method: "GET",
          headers: {
            "X-RapidAPI-Key": "411ee825a7msh3a8ed732e371189p1010b2jsndd91d82558b8",
            "X-RapidAPI-Host": "travel-advisor.p.rapidapi.com",
          }
        }
      );

      const data = await response.json();

      const hotelData = data.data
        ?.filter((item) => item.result_type === "lodging")
        ?.map((item) => ({
          title: item.result_object.name,
          address: item.result_object.address,
          image:
            item.result_object.photo?.images?.large?.url ||
            "https://via.placeholder.com/400x300?text=No+Image",
        }));

      setHotels(hotelData || []);
    } catch (error) {
      console.error("Hotel API Error:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchHotels();
  }, [city]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 capitalize">{city} Hotels</h1>

      {loading && (
        <p className="text-center text-lg font-semibold">Loading hotels...</p>
      )}

      {!loading && hotels.length === 0 && (
        <p className="text-center text-gray-600">No hotels found for {city}</p>
      )}

      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {hotels.map((hotel, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden"
            >
              <img
                src={hotel.image}
                alt={hotel.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-bold">{hotel.title}</h2>
                <p className="text-gray-600 mt-1">{hotel.address}</p>
                <p className="text-yellow-600 font-semibold mt-2">⭐ 5.0</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
