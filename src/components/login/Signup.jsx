import React, { useState } from "react";

function Signup({ onClose, onSignupSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Signup Successful!");
      onSignupSuccess(data.user.name); // ← SAME as your code
    } catch (error) {
      alert("Error connecting to server");
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center 
             bg-white/10 backdrop-blur-md">
      <div className="bg-white p-8 rounded-3xl w-[380px] shadow-2xl relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-600 text-xl hover:text-red-500"
        >
          ✖
        </button>

        <h2 className="text-3xl font-semibold mb-6 text-center text-gray-900">
          Create Account ✨
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 rounded-xl border border-gray-300 
                       focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 rounded-xl border border-gray-300
                       focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-xl border border-gray-300 
                       focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />

          <button
            type="submit"
            className="w-full py-2 rounded-xl font-semibold
                       bg-gradient-to-r from-blue-500 to-blue-700 text-white
                       hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
