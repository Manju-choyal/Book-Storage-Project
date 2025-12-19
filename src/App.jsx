import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './home/Home';
// import Course from './components/Course';
import Courses from './courses/Courses';
import Abouts from './abouts/Abouts';
import Contacts from './contacts/Contacts';






function App() {
  return (
    <div className='dark:bg-slate-900 dark:text-white'>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Courses />} />
        <Route path="/about" element={<Abouts />} />
        <Route path="/contact" element={<Contacts />} />


      </Routes>

    </div>
  );
}

export default App;
