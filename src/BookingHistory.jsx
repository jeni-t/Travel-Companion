import { useEffect, useState } from "react";
import regsiter from "../public/travel_register.jpg"

function BookingHistory() {
  const [bookingData, setBookingData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetch("https://travel-companion-backend-vvy1.onrender.com/api/bookings/history")
      .then((res) => res.json())
      .then((data) => setBookingData(data));
  }, []);

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(bookingData[index]);
  };

  const handleCancel = () => {
    setEditIndex(null);
    setEditData({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (id) => {
    try {
      const response = await fetch(`https://travel-companion-backend-vvy1.onrender.com/api/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      const result = await response.json();
      if (response.ok) {
        const updatedBookings = [...bookingData];
        updatedBookings[editIndex] = result;
        setBookingData(updatedBookings);
        setEditIndex(null);
      } else {
        alert("Update failed: " + result.error);
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Something went wrong!");
    }
  };

  const handleDelete= async(id)=>{
    try{
      const res = await fetch(`https://travel-companion-backend-vvy1.onrender.com/api/bookings/${id}`,{
        method:"DELETE"
      })
      const result = await res.json()
      if(res.ok){
        alert("Booking deleted")
        setBookingData((prev)=>prev.filter((b)=>b._id !==id))
      }else{
         alert("Delete failed: " + result.error);
      }
    }catch(err){
      alert("Something went wrong!");
    }
  }

  return (
    <>
     <img src={regsiter} className="w-full h-screen object-cover opacity-60"/>
   <div className="bg-slate-900 absolute inset-0 max-w-4xl mx-auto px-20 py-8 overflow-y-scroll">
    {/* <div className="box-border h-auto w-full p-4 border-2"> */}
  <h2 className="text-3xl font-bold text-center mb-8 text-white">Booking History</h2>

  {bookingData.length === 0 ? (
    <p className="text-center text-gray-900">No bookings found.</p>
  ) : (
    bookingData.map((booking, index) => (
      <div
        key={index}
        className="bg-gray-100 shadow-md rounded-lg p-6 mb-6 border border-gray-200"
      >
        {editIndex === index ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "name",
              "email",
              "phone",
              "fromDate",
              "toDate",
              "people",
              "aadhar",
              "amounts",
            ].map((field) => (
              <input
                key={field}
                name={field}
                value={editData[field]}
                onChange={handleChange}
                placeholder={field}
                className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
              />
            ))}

            <div className="col-span-1 md:col-span-2 flex gap-4 mt-2">
              <button
                onClick={() => handleSave(booking._id)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-gray-800">
            <p><strong>Name:</strong> {booking.name}</p>
            <p><strong>Email:</strong> {booking.email}</p>
            <p><strong>Phone:</strong> {booking.phone}</p>
            <p><strong>From:</strong> {booking.fromDate}</p>
            <p><strong>To:</strong> {booking.toDate}</p>
            <p><strong>People:</strong> {booking.people}</p>
            <p><strong>Aadhar:</strong> {booking.aadhar}</p>
            <p><strong>Amount:</strong> ₹{booking.amounts}</p>

            <div className="col-span-1 md:col-span-2 flex gap-4 mt-3">
              <button
                onClick={() => handleEdit(index)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(booking._id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    ))
  )}
</div>
{/* </div> */}
    </>
  );
}

export default BookingHistory;
