import React from 'react';
import img from '../assets/images/book lover.jpg'

function Banner() {
    return (
        <>
            <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-20 flex flex-col md:flex-row items-center">

                {/* Left Section */}
                <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-32">
                    <div className='space-y-6'>
                        <h1 className="text-4xl md:text-5xl font-bold leading-snug">
                            Hello, welcome here to learn <br />
                            something <span className="text-pink-500">new everyday!!!</span>
                        </h1>
                        <p className='text-xl'>
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, et totam.
                            Tempora amet atque expedita, quae corrupti totam sed pariatur corporis at
                            veniam est voluptas animi!
                        </p>

                        {/* Email Input */}
                        <div className="flex flex-col items-start gap-4 mt-5">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-pink-500"
                            />
                            <button className="bg-pink-500 text-white rounded-md px-6 py-3 hover:bg-pink-600 transition">
                                Secondary
                            </button>
                        </div>

                    </div>
                </div>

                {/* Right Section */}
                <div className=" order-1 w-full md:w-1/2 flex justify-center">
                    <img src={img} alt="" />
                </div>

            </div>
        </>
    );
}

export default Banner;
