import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
//import HotelPage from "/HotelPage"
function Places(){
  const navigate = useNavigate();
const cities = [
    {
      title: "Madurai",
      country: "Tamil Nadu, India",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/71/bf/0e/madurai-meenakshi-temple.jpg?w=1000&h=1000&s=1",
      route: "/madurai"
    },
    {
      title: "Chennai",
      country: "Tamil Nadu, India",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Chennai_Central.jpg/330px-Chennai_Central.jpg",
      route: "/chennai"
    },
    {
      title: "Bengaluru",
      country: "Karnataka, India",
      image: "https://s7ap1.scene7.com/is/image/incredibleindia/vidhana-soudha-bangalore-karnataka-hero?qlt=82&ts=1742199603184",
      route: "/bengaluru"
    },
    {
      title: "Coimbatore",
      country: "Tamil Nadu, India",
      image: "https://s3.india.com/wp-content/uploads/2025/07/Coimbatore-seasonal-guide.jpg?impolicy=Medium_Widthonly&w=350&h=263",
      route: "/coimbatore"
    },
    {
      title: "Thanjavur",
      country: "Tamil Nadu, India",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLCRWV_UdYFPPw4u4c65RGQf4OMOma0oW6sg&s",
      route: "/thanjavur"
    },
    {
      title: "Kanyakumari",
      country: "Tamil Nadu, India",
      image: "https://travelcrafters.com.au/wp-content/uploads/2025/01/glass-bridge.jpg.webp",
      route: "/kanyakumari"
    }
  ];
  const [places, setPlace] = useState([])
// useEffect(()=>{
//   fetch("https://api.geoapify.com/v2/places?categories=tourism&filter=circle:78.08599,9.91879,10000&limit=6&apiKey=5d3cde60df364cdaa8d29b2e93d2e32b")
//   .then((res)=>res.json())
//   .then((data)=>{
//     const formated = data.features.map((item,index)=>({
//       title:item.properties.name,
//       country:item.properties.address_line2,
//      image: `https://source.unsplash.com/random/400x300?${item.properties.name || 'travel'}`
//     }))
//     setPlace(formated)
//   })
// },[])

return (
    <div className="text-center py-16 px-6">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">Popular Destinations</h2>
      <p className="text-gray-500 mb-12">
        We all live in an age that belongs to the young at heart. Life that is becoming extremely fast, day.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {cities.map((place, index) => (
          <div>
          <div
            key={index}
            className="relative h-64 rounded-lg overflow-hidden shadow-lg group"
          >
            {/* <img
              src={place.image}
              alt={place.title}
              className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
            /> */}
            <div className="absolute inset-0 bg-opacity-30 flex flex-col justify-end p-4 text-white">
                <img
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-300"
                src={place.image}
                alt={place.title}
              />
              <h3 className="absolute inset-0 text-black text-xl font-bold">{place.title}</h3>
              <p className="absolute inset-0 text-black mt-56 font-bold text-sm">{place.country}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
          <button className="relative bg-blue-900 h-10 w-40 my-10" onClick={()=>navigate(place.route)}>View Details</button>
         <button
  className="relative bg-blue-900 h-10 w-40 my-10"
  onClick={() => navigate(`/hotels/${place.title.toLowerCase()}`)}
>
  View Hotel
</button>

          </div>
          </div>
        ))}
      </div>
    </div>
  );

}
export default Places