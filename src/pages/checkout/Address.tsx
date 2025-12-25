import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Address = () => {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { name, phone, address, city, state, pincode } = form;

    if (!name || !phone || !address || !city || !state || !pincode) {
      setError("Please fill all required fields");
      return;
    }

    if (phone.length !== 10) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    if (pincode.length !== 6) {
      setError("Enter a valid 6-digit pincode");
      return;
    }

    nav("/success");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl p-8">
        {/* HEADER */}
        <h2 className="text-2xl font-bold mb-2 text-gray-800">
          Delivery Address
        </h2>
        <p className="text-gray-500 mb-6">
          Enter your address details to receive your order
        </p>

        {error && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        {/* FORM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Full Name"
            className="border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Mobile Number"
            className="border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            className="border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={handleChange}
          />

          <input
            name="state"
            placeholder="State"
            className="border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={handleChange}
          />

          <input
            name="pincode"
            placeholder="Pincode"
            className="border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="House No, Area, Road"
            className="border p-3 rounded col-span-1 md:col-span-2 focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={handleChange}
          />
        </div>

        <div className="mt-6 bg-gray-50 p-4 rounded-lg flex justify-between items-center">
          <div>
            <p className="font-semibold text-gray-700">Expected Delivery</p>
            <p className="text-sm text-gray-500">Within 3–5 business days</p>
          </div>
          <span className="text-green-600 font-bold">FREE</span>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition"
        >
          Place Order Securely
        </button>

        {/* TRUST */}
        <p className="text-center text-sm text-gray-400 mt-4">
          100% Secure Checkout | Trusted Payments
        </p>
      </div>
    </div>
  );
};

export default Address;
