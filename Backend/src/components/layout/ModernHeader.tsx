import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, ChevronDown, Ticket, Settings, LogOut, Sun, Moon } from 'lucide-react';

interface ModernHeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const ModernHeader: React.FC<ModernHeaderProps> = ({ isDarkMode, toggleDarkMode }) => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/entertainment', label: 'Events' },
    { to: '/hotel-booking', label: 'Hotels' },
    { to: '/train-booking', label: 'Trains' },
    { to: '/flight-booking', label: 'Flights' },
    { to: '/bus-booking', label: 'Buses' },
  ];

  const profileItems = [
    { to: '/user-dashboard', label: 'My Bookings', icon: Ticket },
    { to: '/profile', label: 'Profile/Settings', icon: Settings },
    { to: '/logout', label: 'Logout', icon: LogOut },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isProfileDropdownOpen) {
        setIsProfileDropdownOpen(false);
        profileRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (isProfileDropdownOpen && profileDropdownRef.current && !profileDropdownRef.current.contains(e.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileDropdownOpen]);

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled 
          ? isDarkMode
            ? 'bg-gray-900/70 backdrop-blur-2xl border-b border-gray-700/30 shadow-2xl shadow-gray-900/25'
            : 'bg-white/70 backdrop-blur-2xl border-b border-gray-200/30 shadow-2xl shadow-gray-900/15'
          : isDarkMode
          ? 'bg-gray-900/40 backdrop-blur-xl border-b border-gray-700/20 shadow-xl shadow-gray-900/10'
          : 'bg-white/40 backdrop-blur-xl border-b border-gray-200/20 shadow-xl shadow-gray-900/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="group">
              <span className={`text-2xl font-bold tracking-tight transition-all duration-300 group-hover:scale-105 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent' 
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'
              }`}>
                Passify
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`${isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} px-3 py-2 text-sm font-medium transition-colors duration-200 relative group`}
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            {/* Profile Avatar */}
            <div className="relative" ref={profileDropdownRef}>
              <button
                ref={profileRef}
                onClick={toggleProfileDropdown}
                className={`flex items-center space-x-2 p-2 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
                aria-expanded={isProfileDropdownOpen}
                aria-controls="profile-dropdown"
                aria-label="User profile menu"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <ChevronDown className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} transition-transform duration-200 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Profile Dropdown */}
              {isProfileDropdownOpen && (
                <div
                  id="profile-dropdown"
                  className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg border py-1 z-50 transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-800/95 backdrop-blur-xl border-gray-700/50' 
                      : 'bg-white/95 backdrop-blur-xl border-gray-200/50'
                  }`}
                  role="menu"
                >
                  {profileItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-center space-x-3 px-4 py-2 text-sm transition-colors duration-150 ${
                          isDarkMode 
                            ? 'text-gray-300 hover:bg-gray-700 hover:text-white' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                        role="menuitem"
                        onClick={() => setIsProfileDropdownOpen(false)}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ModernHeader;