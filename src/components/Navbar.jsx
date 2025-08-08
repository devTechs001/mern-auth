import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import NotificationCenter from "./NotificationCenter";
import {
    UserIcon,
    Cog6ToothIcon,
    ArrowRightEndOnRectangleIcon,
    Bars3Icon,
    XMarkIcon,
    HomeIcon,
    ChartBarIcon,
    SunIcon,
    MoonIcon
} from "@heroicons/react/24/outline";

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme, isDark } = useTheme();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsUserMenuOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleUserMenu = () => {
        setIsUserMenuOpen(!isUserMenuOpen);
    };

    return (
        <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-gray-800 dark:via-gray-900 dark:to-black shadow-lg sticky top-0 z-40 transition-colors duration-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <span className="text-white text-xl font-bold">AuthFlow</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className="text-white hover:text-blue-200 transition-colors duration-200 flex items-center space-x-1"
                        >
                            <HomeIcon className="w-4 h-4" />
                            <span>Home</span>
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="text-white hover:text-blue-200 transition-colors duration-200 flex items-center space-x-1"
                                >
                                    <ChartBarIcon className="w-4 h-4" />
                                    <span>Dashboard</span>
                                </Link>

                                {/* Theme Toggle */}
                                <button
                                    onClick={toggleTheme}
                                    className="p-2 text-white hover:text-blue-200 transition-colors duration-200 rounded-lg hover:bg-white/10"
                                    title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                                >
                                    {isDark ? (
                                        <SunIcon className="w-5 h-5" />
                                    ) : (
                                        <MoonIcon className="w-5 h-5" />
                                    )}
                                </button>

                                {/* Notifications */}
                                <NotificationCenter />

                                {/* User Menu */}
                                <div className="relative">
                                    <button
                                        onClick={toggleUserMenu}
                                        className="flex items-center space-x-2 text-white hover:text-blue-200 transition-colors duration-200"
                                    >
                                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center overflow-hidden">
                                            {user.profilePicture ? (
                                                <img
                                                    src={`http://localhost:5000${user.profilePicture}`}
                                                    alt="Profile"
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <UserIcon className="w-5 h-5" />
                                            )}
                                        </div>
                                        <span className="hidden lg:block">{user.name}</span>
                                    </button>

                                    <AnimatePresence>
                                        {isUserMenuOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
                                            >
                                                <Link
                                                    to="/profile"
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    <UserIcon className="w-4 h-4 mr-2" />
                                                    Profile
                                                </Link>
                                                <Link
                                                    to="/settings"
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    <Cog6ToothIcon className="w-4 h-4 mr-2" />
                                                    Settings
                                                </Link>
                                                <button
                                                    onClick={handleLogout}
                                                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                >
                                                    <ArrowRightEndOnRectangleIcon className="w-4 h-4 mr-2" />
                                                    Logout
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/login"
                                    className="text-white hover:text-blue-200 transition-colors duration-200"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors duration-200 font-medium"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-white hover:text-blue-200 transition-colors duration-200"
                        >
                            {isMenuOpen ? (
                                <XMarkIcon className="w-6 h-6" />
                            ) : (
                                <Bars3Icon className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden border-t border-blue-500 mt-2 pt-4 pb-4"
                        >
                            <div className="flex flex-col space-y-4">
                                <Link
                                    to="/"
                                    className="text-white hover:text-blue-200 transition-colors duration-200 flex items-center space-x-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <HomeIcon className="w-4 h-4" />
                                    <span>Home</span>
                                </Link>

                                {user ? (
                                    <>
                                        <Link
                                            to="/dashboard"
                                            className="text-white hover:text-blue-200 transition-colors duration-200 flex items-center space-x-2"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <ChartBarIcon className="w-4 h-4" />
                                            <span>Dashboard</span>
                                        </Link>
                                        <Link
                                            to="/profile"
                                            className="text-white hover:text-blue-200 transition-colors duration-200 flex items-center space-x-2"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <UserIcon className="w-4 h-4" />
                                            <span>Profile</span>
                                        </Link>
                                        <Link
                                            to="/settings"
                                            className="text-white hover:text-blue-200 transition-colors duration-200 flex items-center space-x-2"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <Cog6ToothIcon className="w-4 h-4" />
                                            <span>Settings</span>
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="text-white hover:text-blue-200 transition-colors duration-200 flex items-center space-x-2 text-left"
                                        >
                                            <ArrowRightEndOnRectangleIcon className="w-4 h-4" />
                                            <span>Logout</span>
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            className="text-white hover:text-blue-200 transition-colors duration-200"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            to="/register"
                                            className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors duration-200 font-medium text-center"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            Sign Up
                                        </Link>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
