import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Hotel() {
  const [hotels, setHotels] = useState([]);
const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://travel-advisor.p.rapidapi.com/locations/search?query=madurai&lang=en_US",
      {
        method: "GET",
        headers: {
          "X-RapidAPI-Key": "411ee825a7msh3a8ed732e371189p1010b2jsndd91d82558b8",
          "X-RapidAPI-Host": "travel-advisor.p.rapidapi.com",
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        const hotelData = data.data
          .filter((item) => item.result_type === "lodging") // only hotels
          .map((item) => ({
            title: item.result_object.name,
            category: item.result_object.category?.name,
            image: item.result_object.photo?.images?.medium?.url,
            location: item.result_object.location_string,
          }));
        setHotels(hotelData);
      });
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {hotels.map((hotel, index) => (
          <div
            key={index}
            className="max-w-md bg-white rounded-xl shadow-md overflow-hidden"
          >
            <img
              className="w-full h-56 object-cover"
              src={hotel.image}
              alt={hotel.title}
            />
            <div className="grid grid-cols-2 gap-4">
            <div className="p-4 text-left">
              <h2 className="text-xl font-bold text-gray-800">{hotel.title}</h2>
              <p className="text-sm text-gray-600 mt-1">{hotel.location}</p>
              <p className="text-sm text-gray-400 mt-1">{hotel.category}</p>
              <p className="text-yellow-600 font-semibold mt-2">5⭐</p>
            </div>
            <button className="bg-blue-900 h-10 w-30 my-8 mx-12" onClick={()=>navigate("/booknow")}>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Hotel;
