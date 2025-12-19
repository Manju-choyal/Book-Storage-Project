import React from "react";
import { FaBullseye, FaRocket, FaUsers, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

function About() {
    return (
        <>
            <div className="pt-28 pb-16 px-6 text-center max-w-5xl mx-auto">

                {/* HEADING */}
                <h1 className="text-4xl font-bold text-gray-800">
                    About <span className="text-pink-500">BackStorage</span>
                </h1>

                {/* SUB TEXT */}
                <p className="text-gray-600 mt-4">
                    A modern learning platform designed to make education easier,
                    structured and more enjoyable for every learner.
                </p>

                {/* BUTTON (optional, like your course page) */}
                <Link to='/course'>
                    <button className='bg-pink-500 text-white px-4 py-2 rounded-md  hover:bg-pink-700 duration-300 mt-6'>Back</button>
                </Link>
                {/* ABOUT CARDS SECTION */}
                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    {/* CARD 1 – Who We Are */}
                    <div className="bg-white p-8 shadow-lg rounded-2xl">
                        <FaUsers className="text-4xl mx-auto text-pink-500" />
                        <h3 className="text-xl font-semibold mt-4">Who We Are</h3>
                        <p className="text-gray-600 mt-2">
                            A passionate team focused on creating a better learning experience.
                        </p>
                    </div>

                    {/* CARD 2 – Mission */}
                    <div className="bg-white p-8 shadow-lg rounded-2xl">
                        <FaBullseye className="text-4xl mx-auto text-pink-500" />
                        <h3 className="text-xl font-semibold mt-4">Our Mission</h3>
                        <p className="text-gray-600 mt-2">
                            To deliver high-quality and practical learning for students.
                        </p>
                    </div>

                    {/* CARD 3 – Vision */}
                    <div className="bg-white p-8 shadow-lg rounded-2xl">
                        <FaRocket className="text-4xl mx-auto text-pink-500" />
                        <h3 className="text-xl font-semibold mt-4">Our Vision</h3>
                        <p className="text-gray-600 mt-2">
                            To make education accessible and enjoyable anytime, anywhere.
                        </p>
                    </div>

                </div>

                {/* WHY CHOOSE US */}
                <h2 className="text-3xl font-bold text-gray-800 mt-20">
                    Why Choose Us?
                </h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mt-10">
                    {[
                        "Beginner-friendly learning",
                        "Project-based content",
                        "Easy UI & structured flow",
                        "Affordable & accessible",
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="bg-white shadow-md p-6 rounded-xl text-center"
                        >
                            <FaCheckCircle className="text-pink-500 text-3xl mx-auto" />
                            <p className="text-gray-700 mt-3">{item}</p>
                        </div>
                    ))}
                </div>

            </div>


        </>
    );
}

export default About;
