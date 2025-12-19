import React, { useState, useEffect } from "react";
import Login from "./login/Login";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
    const [showLogin, setShowLogin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true"
    );
    const [username, setUsername] = useState(localStorage.getItem("username") || "");
    const [menuOpen, setMenuOpen] = useState(false);

    const navigate = useNavigate();
    const element = document.documentElement;

    // Theme handling
    useEffect(() => {
        if (theme === "dark") {
            element.classList.add("dark");
            document.body.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            element.classList.remove("dark");
            document.body.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [theme]);

    const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

    const handleLoginSuccess = (name) => {
        setIsLoggedIn(true);
        setUsername(name);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", name);
        setShowLogin(false);
        navigate("/course");
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setUsername("");
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");
    };

    const handleCourseClick = () => {
        if (isLoggedIn) {
            navigate("/course");
        } else {
            setShowLogin(true);
        }
    };

    return (
        <>
            {/* NAVBAR */}
            <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full top-0 left-0 z-50 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">

                        {/* Logo */}
                        <a href="/" className="text-xl font-bold text-gray-800 dark:text-white">
                            BookStorage
                        </a>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex space-x-6 items-center">
                            <a
                                href="/"
                                className="font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                            >
                                Home
                            </a>

                            <button
                                onClick={handleCourseClick}
                                className="font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                            >
                                Courses
                            </button>

                            <a
                                href="/about"
                                className="font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                            >
                                About
                            </a>

                            <a
                                href="/contact"
                                className="font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                            >
                                Contact
                            </a>

                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="absolute right-2 top-2 text-gray-500 dark:text-gray-400">
                                    🔍
                                </span>
                            </div>
                        </div>

                        {/* Desktop Buttons */}
                        <div className="hidden lg:flex items-center space-x-4">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white"
                            >
                                {theme === "dark" ? "☀️" : "🌙"}
                            </button>

                            {!isLoggedIn ? (
                                <button
                                    onClick={() => setShowLogin(true)}
                                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                                >
                                    Login
                                </button>
                            ) : (
                                <div className="flex items-center space-x-3">
                                    <span className="text-gray-800 dark:text-gray-200 font-medium">
                                        {username}
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Hamburger Icon */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="lg:hidden text-3xl text-gray-800 dark:text-white"
                        >
                            ☰
                        </button>
                    </div>
                </div>
            </nav>

            {/* MOBILE MENU */}
            {menuOpen && (
                <div className="lg:hidden bg-white dark:bg-gray-900 shadow-md py-4 px-6 space-y-4 mt-16 fixed w-full z-40">
                    <a href="/" className="block font-semibold text-gray-700 dark:text-gray-300">
                        Home
                    </a>

                    <button
                        onClick={handleCourseClick}
                        className="block text-left font-semibold text-gray-700 dark:text-gray-300"
                    >
                        Courses
                    </button>

                    <a href="/about" className="block font-semibold text-gray-700 dark:text-gray-300">
                        About
                    </a>

                    <a href="/contact" className="block font-semibold text-gray-700 dark:text-gray-300">
                        Contact
                    </a>

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
                    >
                        {theme === "dark" ? "☀️" : "🌙"}
                    </button>

                    {!isLoggedIn ? (
                        <button
                            onClick={() => setShowLogin(true)}
                            className="bg-black text-white w-full py-2 rounded-lg"
                        >
                            Login
                        </button>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="bg-red-600 text-white w-full py-2 rounded-lg"
                        >
                            Logout
                        </button>
                    )}
                </div>
            )}

            {/* Login Popup */}
            {showLogin && (
                <Login
                    onClose={() => setShowLogin(false)}
                    onLoginSuccess={handleLoginSuccess}
                />
            )}
        </>
    );
}

export default Navbar;
