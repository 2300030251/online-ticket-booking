import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

interface NavbarProps {
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode = false, toggleDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/entertainment', label: 'Entertainment' },
    { to: '/hotel-booking', label: 'Hotel Booking' },
    { to: '/train-booking', label: 'Train Booking' },
    { to: '/flight-booking', label: 'Flight Booking' },
    { to: '/events', label: 'Events' },
    { to: '/categories', label: 'Categories' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];



  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? isDarkMode
            ? 'bg-gray-900/95 backdrop-blur-xl border-b border-gray-700/50 shadow-xl'
            : 'bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-xl'
          : isDarkMode
          ? 'bg-gray-900/80 backdrop-blur-lg border-b border-gray-700/30 shadow-lg'
          : 'bg-white/80 backdrop-blur-lg border-b border-gray-200/30 shadow-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between min-h-16 py-2 sm:py-0">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
                <span className="text-white font-bold text-sm">TB</span>
              </div>
              <span className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} hidden sm:block`}>TicketBook</span>
            </Link>
          </div>

          {/* Navigation Links - Always Visible */}
          <nav className="flex-1 mx-4 sm:mx-8">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`${
                    isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
                  } px-3 py-2 text-sm font-medium transition-colors duration-200 relative group whitespace-nowrap`}
                >
                  {item.label}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                </Link>
              ))}
            </div>
          </nav>

          {/* Theme Toggle */}
          {toggleDarkMode && (
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-2 sm:mt-0 ${
                isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
              }`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;