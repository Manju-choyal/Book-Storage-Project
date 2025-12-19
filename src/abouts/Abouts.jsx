import React from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import About from '../components/About';

function Abouts() {
    return (
        <div>
            <Navbar />
            <div className='min-h-screen'>
                <About />
            </div>
            <Footer />
        </div>
    );
}

export default Abouts;
