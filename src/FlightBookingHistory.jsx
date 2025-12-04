import React, { useEffect, useState } from "react";
import axios from "axios";

export default function FlightBookingHistory() {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const loadHistory = async () => {
    const res = await fetch(
      "https://travel-companion-backend-vvy1.onrender.com/api/flightbooking/flighthistory"
    );
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    await axios.delete(`https://travel-companion-backend-vvy1.onrender.com/api/flightbooking/delete/${id}`);
    loadHistory();
  };

  const handleEdit = (booking) => {
    setEditId(booking._id);
    setEditForm({ ...booking });
  };

  const saveEdit = async () => {
    await axios.put(
      `https://travel-companion-backend-vvy1.onrender.com/api/flightbooking/update/${editId}`,
      editForm
    );
    setEditId(null);
    loadHistory();
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center relative p-10"
      style={{
        backgroundImage:
          "url('https://productimages.withfloats.com/serviceimages/tile/66e04db7fb564407d5b4b299Flight-Tickets-Rule')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl text-center font-bold text-white mb-10 drop-shadow-xl">
          ✈ Booking History
        </h1>

        {data.length === 0 && (
          <p className="text-white text-center text-lg">
            No bookings found.
          </p>
        )}

        {data.map((b) => (
          <div
            key={b._id}
            className="glass p-6 mb-8 rounded-2xl shadow-2xl text-white"
          >
            {editId === b._id ? (
              /* ---------------- EDIT MODE ---------------- */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(editForm).map(
                  (key) =>
                    key !== "_id" && (
                      <input
                        key={key}
                        className="input"
                        value={editForm[key]}
                        onChange={(e) =>
                          setEditForm({ ...editForm, [key]: e.target.value })
                        }
                      />
                    )
                )}

                <div className="col-span-2 flex gap-4 mt-3">
                  <button
                    onClick={saveEdit}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="bg-gray-600 text-white px-6 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              /* ---------------- NORMAL VIEW ---------------- */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* LEFT */}
                <div>
                  <p><strong>Name:</strong> {b.name}</p>
                  <p><strong>Phone:</strong> {b.phone}</p>
                  <p><strong>To:</strong> {b.to}</p>
                  <p><strong>Aadhar:</strong> {b.aadhar}</p>
                </div>

                {/* RIGHT */}
                <div>
                  <p><strong>Email:</strong> {b.email}</p>
                  <p><strong>From:</strong> {b.from}</p>
                  <p><strong>People:</strong> {b.adults}</p>
                  <p className="text-green-300 text-xl font-bold">
                    ₹{b.amount}
                  </p>
                </div>

                <div className="col-span-2 flex gap-4 mt-3">
                  <button
                    onClick={() => handleEdit(b)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(b._id)}
                    className="bg-red-600 text-white px-6 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
