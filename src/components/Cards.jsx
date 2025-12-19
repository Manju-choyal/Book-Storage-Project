import React from "react";

function Cards({ item }) {
    console.log(item);

    return (
        <div className="flex justify-center items-center p-6">
            <div className="bg-white w-100 rounded-2xl shadow-md overflow-hidden hover:scale-105 duration-200">
                {/* Image */}
                <img
                    className="w-full h-80 object-cover"
                    
                    src={item.image}
                    alt="Shoes"
                />

                {/* Body */}
                <div className="p-5">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        {item.name}
                        <span className="bg-pink-600 text-white text-xs px-2 py-1 rounded-full">
                            {item.category}
                        </span>
                    </h2>

                    <p className="text-gray-600 text-sm mt-3">
                        {item.title}
                    </p>

                    {/* Tags */}
                    <div className="flex justify-between   gap-2 mt-4">
                        <span className="border border-gray-300 text-gray-600 text-xs px-3 py-1 rounded-full">
                            ${item.price}
                        </span>
                        <span className="border border-gray-300 text-gray-600 text-xs px-3 py-1 rounded-full hover:bg-pink-600 hover:text-white duration-200">
                            Buy Now
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cards;
