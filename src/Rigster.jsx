import { Link, useNavigate } from "react-router-dom";
import regsiter from "../public/travel_register.jpg";
import { useState } from "react";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    lastname: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://travel-companion-backend-vvy1.onrender.com/api/auth/register",
        formData
      );

      alert(res.data.msg);

      // Only go to home IF registered successfully
      navigate("/home");

    } catch (err) {
      console.log("Register error:", err);

      if (err.response?.data?.msg) {
        alert(err.response.data.msg); // show backend message
      } else {
        alert("Server not responding or unknown error.");
      }
    }
  };

  return (
    <>
      <img src={regsiter} className="w-full h-screen object-cover opacity-60" />

      <form onSubmit={handleSubmit} className="p-4">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-slate-800 bg-opacity-90 p-10 rounded-lg shadow-lg w-[500px]">
            <div className="grid gap-4">

              <div className="grid grid-cols-2 gap-4">
                <input
                  className="bg-white w-full h-10 px-2 rounded"
                  name="name"
                  placeholder="First Name"
                  onChange={handleChange}
                />
                <input
                  className="bg-white w-full h-10 px-2 rounded"
                  name="lastname"
                  placeholder="Last Name"
                  onChange={handleChange}
                />
              </div>

              <input
                className="bg-white w-full h-10 px-2 rounded"
                name="email"
                placeholder="Email"
                onChange={handleChange}
              />

              <input
                className="bg-white w-full h-10 px-2 rounded"
                name="phone"
                placeholder="Phone"
                onChange={handleChange}
              />
              <div className="relative">
              <input
                className="bg-white w-full h-10 px-2 rounded"
                name="password"
                placeholder="Password"
                type={show ? "text" : "password"}
                onChange={handleChange}
              />
              <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-2 top-2 text-sm text-gray-600"
                >
                  {show ? "Hide" : "Show"}
                </button>
               </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="submit"
                  className="bg-yellow-500 py-2"
                >
                  Register
                </button>

                <Link to="/login">
                  <button className="bg-yellow-500 w-full py-2">Login</button>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default Register;
