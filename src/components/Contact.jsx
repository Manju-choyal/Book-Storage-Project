import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !email || !message) {
            alert("All fields are required");
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/api/contact/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });

            const data = await res.json();
            alert(data.message);

            setName("");
            setEmail("");
            setMessage("");
        } catch (error) {
            alert("Something went wrong");
        }
    };

    return (
        <div className="pt-28 pb-16 px-6 text-center max-w-5xl mx-auto">

            {/* HEADING */}
            <h1 className="text-4xl font-bold text-gray-800">
                Contact <span className="text-pink-500">Us</span>
            </h1>
            <p className="text-gray-600 mt-4">
                Have questions or need help? Feel free to reach out anytime!
            </p>

            {/* CONTACT CARDS */}
            <div className="grid sm:grid-cols-3 gap-8 mt-14">

                {/* EMAIL */}
                <div className="bg-white p-8 shadow-lg rounded-2xl hover:scale-105 transition">
                    <div className="w-14 h-14 mx-auto flex items-center justify-center bg-pink-100 rounded-full">
                        <FaEnvelope className="text-2xl text-pink-500" />
                    </div>
                    <h3 className="text-xl font-semibold mt-4">Email</h3>
                    <a
                        href="mailto:support@backstorage.com"
                        className="text-gray-600 mt-2 block hover:text-pink-500"
                    >
                        support@backstorage.com
                    </a>
                </div>

                {/* PHONE */}
                <div className="bg-white p-8 shadow-lg rounded-2xl hover:scale-105 transition">
                    <div className="w-14 h-14 mx-auto flex items-center justify-center bg-pink-100 rounded-full">
                        <FaPhoneAlt className="text-2xl text-pink-500" />
                    </div>
                    <h3 className="text-xl font-semibold mt-4">Phone</h3>
                    <a
                        href="tel:+919876543210"
                        className="text-gray-600 mt-2 block hover:text-pink-500"
                    >
                        +91 98765 43210
                    </a>
                </div>

                {/* LOCATION */}
                <div className="bg-white p-8 shadow-lg rounded-2xl hover:scale-105 transition">
                    <div className="w-14 h-14 mx-auto flex items-center justify-center bg-pink-100 rounded-full">
                        <FaMapMarkerAlt className="text-2xl text-pink-500" />
                    </div>
                    <h3 className="text-xl font-semibold mt-4">Location</h3>
                    <a
                        href="https://www.google.com/maps?q=New+Delhi+India"
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-600 mt-2 block hover:text-pink-500"
                    >
                        New Delhi, India
                    </a>
                </div>
            </div>

            {/* CONTACT FORM */}
            <div className="bg-white max-w-3xl mx-auto mt-16 p-10 shadow-lg rounded-2xl text-left">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    Send Us a Message
                </h2>

                <form onSubmit={handleSubmit} className="grid gap-6">
                    <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 border rounded-lg outline-none focus:border-pink-500"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 border rounded-lg outline-none focus:border-pink-500"
                    />

                    <textarea
                        rows="5"
                        placeholder="Your Message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full p-3 border rounded-lg outline-none focus:border-pink-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Contact;
