import React, { useState } from "react";
import Signup from "./Signup";

function Login({ onClose, onLoginSuccess }) {
    const [showSignup, setShowSignup] = useState(false);
    const [formData, setFormData] = useState({ email: "", password: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message);
                return;
            }

            // Token save (UI nahi bigadta)
            localStorage.setItem("token", data.token);

            alert("Login Successful!");
            onLoginSuccess(data.user.name); // ← SAME
        } catch (error) {
            alert("Server error");
        }
    };


    if (showSignup) {
        return <Signup onClose={onClose} onSignupSuccess={onLoginSuccess} />;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center 
             bg-white/10 backdrop-blur-md"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >


            <div className="bg-white p-8 rounded-3xl shadow-2xl w-[380px] relative">

                <button
                    onClick={onClose}
                    className="absolute top-3 right-4 text-gray-600 text-xl hover:text-red-500"
                >
                    ✖
                </button>

                <h2 className="text-3xl font-semibold mb-6 text-center text-gray-900">
                    Welcome Back 👋
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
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
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />

                    <button
                        type="submit"
                        className="w-full py-2 rounded-xl font-semibold 
                                   bg-gradient-to-r from-blue-500 to-blue-700 text-white
                                   hover:opacity-90 transition"
                    >
                        Login
                    </button>
                </form>

                <p className="text-sm text-center text-gray-700 mt-4">
                    Don’t have an account?{" "}
                    <button
                        onClick={() => setShowSignup(true)}
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;
