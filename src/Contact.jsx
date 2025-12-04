import React, { useState } from "react";
import axios from "axios";

export default function Contact() {
     const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://travel-companion-backend-vvy1.onrender.com/api/contactpage", formData);
      alert("Message Sent Successfully!");
      console.log(res.data);

      // Clear form
      setFormData({
        name: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });

    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-6xl shadow-lg rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative bg-black text-white p-10 flex flex-col justify-center">
          {/* Background image overlay */}
          <div className="absolute inset-0 bg-[url('/contact-bg.jpg')] bg-cover bg-center opacity-40"></div>

          <div className="relative z-10 space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">Address</h3>
              <p className="text-sm">
                Mada Center 8th floor, 379 abc St,<br />
                Chennai, TamilNadu
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Lets Talk</h3>
              <p className="text-green-400 font-medium text-sm">+91 12345 567890</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">General Support</h3>
              <p className="text-green-400 text-sm">contact@example.com</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-10 bg-white">
          <h2 className="text-2xl font-semibold mb-8 text-center">Send Us A Message</h2>

          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Name */}
            <div>
              <label className="text-sm font-semibold">Tell us your name *</label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="First name"
                  className="border p-3 rounded-md text-sm w-full bg-gray-100"
                />
                <input
                  type="text"
                   value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className="border p-3 rounded-md text-sm w-full bg-gray-100"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold">Enter your email *</label>
              <input
                type="email"
                 name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Eg. example@email.com"
                className="border p-3 rounded-md text-sm w-full bg-gray-100 mt-2"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold">Enter phone number</label>
              <input
                type="text"
                 name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Eg. +1 800 000000"
                className="border p-3 rounded-md text-sm w-full bg-gray-100 mt-2"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-sm font-semibold">Message *</label>
              <textarea
               name="message"
                value={formData.message}
                onChange={handleChange}
                className="border p-3 rounded-md text-sm w-full bg-gray-100 mt-2 h-32"
                placeholder="Write us a message"
              ></textarea>
            </div>

            <button className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-md w-full font-semibold">
              SEND MESSAGE
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
