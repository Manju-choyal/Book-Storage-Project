import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Cards from './Cards';

function Course() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => setList(data))
      .catch((err) => console.log("Error fetching courses:", err));
  }, []);

  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
        <div className='mt-32 items-center justify-center text-center'>
          <h1 className='text-2xl font-semibold md:text-4xl'>
            We're delighted to have you <span className='text-pink-500'>here! :)</span>
          </h1>
          <p className='mt-10'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, et totam.
            Tempora amet atque expedita, quae corrupti totam sed pariatur corporis at
            veniam est voluptas animi!
          </p>
          <Link to='/'>
            <button className='bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 mt-6'>
              Back
            </button>
          </Link>
        </div>

        <div className='mt-6 grid grid-cols-1 md:grid-cols-4 gap-6'>
          {list.length === 0 ? (
            <p className='text-center col-span-4'>Loading Courses...</p>
          ) : (
            list.map((item) => (
              <Cards item={item} key={item._id} />
            ))
          )}
        </div>
      </div>

    </>
  );
}

export default Course;
