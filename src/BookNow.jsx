// import { useEffect, useState } from "react";
// import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

// function BookNow({ amount }) {
//   const stripe = useStripe();
//   const elements = useElements();
//   const [clientSecret, setClientSecret] = useState("");

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     people: "",
//     fromDate: "",
//     toDate: "",
//     paymentMethod: "",
//     aadhar: "",
//     amounts:"",
//   });

//   // Fetch clientSecret from backend
//   useEffect(() => {
//     if (formData.paymentMethod === "Credit Card" || formData.paymentMethod === "Debit Card") {
//       fetch("http://localhost:5000/api/payments/create-payment-intent", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ amount }),
//       })
//         .then((res) => res.json())
//         .then((data) => setClientSecret(data.clientSecret))
//         .catch((err) => {
//           console.error("Payment intent error:", err);
//           alert("Failed to initiate payment.");
//         });
//     }
//   }, [amount, formData.paymentMethod]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (
//       formData.paymentMethod === "Credit Card" ||
//       formData.paymentMethod === "Debit Card"
//     ) {
//       if (!stripe || !elements) return;

//       if (!clientSecret) {
//         alert("Payment not ready yet. Try again.");
//         return;
//       }

//       const card = elements.getElement(CardElement);
//       const result = await stripe.confirmCardPayment(clientSecret, {
//         payment_method: {
//           card,
//         },
//       });

//       if (result.error) {
//         alert(result.error.message);
//         return;
//       }

//       if (result.paymentIntent.status !== "succeeded") {
//         alert("Payment failed.");
//         return;
//       }

//       alert("Payment successful!");
//     }

//     try {
//       const response = await fetch("http://localhost:5000/api/bookings/book", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const result = await response.json();
//       if (response.ok) {
//         alert("Booking submitted successfully!");
//         console.log("Booking saved:", result);
//       } else {
//         alert("Booking failed: " + result.error);
//       }
//     } catch (err) {
//       alert("Something went wrong!");
//       console.error(err);
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-md mt-10">
//       <h2 className="text-2xl font-bold mb-6 text-center">Hotel Booking Form</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input type="text" name="name" placeholder="Full Name" className="w-full border p-2 rounded" required onChange={handleChange} />
//         <input type="email" name="email" placeholder="Email" className="w-full border p-2 rounded" required onChange={handleChange} />
//         <input type="tel" name="phone" placeholder="Mobile Number" className="w-full border p-2 rounded" required onChange={handleChange} />
//         <input type="number" name="people" placeholder="No. of People" className="w-full border p-2 rounded" required onChange={handleChange} />

//         <div className="flex gap-4">
//           <input type="date" name="fromDate" className="w-1/2 border p-2 rounded" required onChange={handleChange} />
//           <input type="date" name="toDate" className="w-1/2 border p-2 rounded" required onChange={handleChange} />
//         </div>
// <input type="number" name="amounts" placeholder="Amount" className="w-full border p-2 rounded" required onChange={handleChange} />
//         <select name="paymentMethod" className="w-full border p-2 rounded" required onChange={handleChange}>
//           <option value="">-- Select Payment Method --</option>
//           <option value="Credit Card">Credit Card</option>
//           <option value="Debit Card">Debit Card</option>
//           <option value="UPI">UPI</option>
//           <option value="Cash on Arrival">Cash on Arrival</option>
//         </select>

//         {(formData.paymentMethod === "Credit Card" || formData.paymentMethod === "Debit Card") && (
//           <div className="space-y-2">
//             <CardElement className="border p-2 rounded" />
//           </div>
//         )}

//         <input type="text" name="aadhar" placeholder="Aadhar Number" className="w-full border p-2 rounded" required onChange={handleChange} />

//         <button type="submit" disabled={!stripe && (formData.paymentMethod === "Credit Card" || formData.paymentMethod === "Debit Card")} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
//           Book Now
//         </button>
//       </form>
//     </div>
//   );
// }

// export default BookNow;


import { useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import regsiter from "../public/travel_register.jpg"

function BookNow({ amount }) {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    people: "",
    fromDate: "",
    toDate: "",
    paymentMethod: "",
    aadhar: "",
    amounts: "",
  });

  useEffect(() => {
    if (
      formData.paymentMethod === "Credit Card" ||
      formData.paymentMethod === "Debit Card"
    ) {
      fetch("https://travel-companion-backend-vvy1.onrender.com/api/payments/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      })
        .then((res) => res.json())
        .then((data) => setClientSecret(data.clientSecret))
        .catch((err) => {
          console.error("Payment intent error:", err);
          alert("Failed to initiate payment.");
        });
    }
  }, [amount, formData.paymentMethod]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.paymentMethod === "Credit Card" ||
      formData.paymentMethod === "Debit Card"
    ) {
      if (!stripe || !elements) return;

      if (!clientSecret) {
        alert("Payment not ready yet. Try again.");
        return;
      }

      const card = elements.getElement(CardElement);
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
        },
      });

      if (result.error) {
        alert(result.error.message);
        return;
      }

      if (result.paymentIntent.status !== "succeeded") {
        alert("Payment failed.");
        return;
      }

      alert("✅ Payment successful!");
    }

    try {
      const response = await fetch("https://travel-companion-backend-vvy1.onrender.com/api/bookings/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (response.ok) {
        alert("✅ Booking submitted successfully!");
        console.log("Booking saved:", result);
      } else {
        alert("❌ Booking failed: " + result.error);
      }
    } catch (err) {
      alert("❌ Something went wrong!");
      console.error(err);
    }
  };

  return (
    <>
     <img src={regsiter} className="w-full h-screen object-cover opacity-60"/>
    {/* <img src={regsiter} className="w-full h-screen object-cover opacity-60"/> */}
    {/* <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8"> */}
       <div className="absolute inset-0 flex items-center justify-center">
    <div className="bg-slate-800 bg-opacity-90 p-10 rounded-lg shadow-lg w-[700px] ...">
        <div className="grid gap-4">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
           Hotel Booking
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="input-style bg-white py-2"
              required
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="input-style bg-white py-2"
              required
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              className="input-style bg-white py-2"
              required
              onChange={handleChange}
            />
            <input
              type="number"
              name="people"
              placeholder="No. of People"
              className="input-style bg-white py-2"
              required
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="date"
              name="fromDate"
              className="input-style bg-white py-2"
              required
              onChange={handleChange}
            />
            <input
              type="date"
              name="toDate"
              className="input-style bg-white py-2"
              required
              onChange={handleChange}
            />
          </div>

          <input
            type="number"
            name="amounts"
            placeholder="Amount (INR)"
            className="input-style bg-white py-2 mr-4" 
            required
            onChange={handleChange}
          />

        <input
            type="text"
            name="aadhar"
            placeholder="Aadhar Number"
            className="input-style bg-white py-2"
            required
            onChange={handleChange}
          />

          <select
            name="paymentMethod"
            className="input-style bg-white py-2 ml-4"
            required
            onChange={handleChange}
          >
            <option value="">-- Select Payment Method --</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="UPI">UPI</option>
            <option value="Cash on Arrival">Cash on Arrival</option>
          </select>

          {(formData.paymentMethod === "Credit Card" ||
            formData.paymentMethod === "Debit Card") && (
            <div className="border rounded-md p-4 bg-white">
              <label className="block text-gray-600 mb-2 font-medium">
                Enter Card Details:
              </label>
              <CardElement className="p-2 border rounded bg-gray-50" />
            </div>
          )}


          <button
            type="submit"
            disabled={
              !stripe &&
              (formData.paymentMethod === "Credit Card" ||
                formData.paymentMethod === "Debit Card")
            }
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-300"
          >
             Book Now
          </button>
          <button onClick={()=>navigate("/booking_history")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-300">View History</button>
        </form>
      </div>
    </div>
    </div>
    </>
  );
}

export default BookNow;
