import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, User, Menu, X, ChevronDown, LogIn, UserPlus, Search, ShoppingBag, Phone, Bell, Globe, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [scrolled, setScrolled] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<null | 'categories' | 'events' | 'user' | 'auth'>(null);
  const { token, role, logout } = useAuth();
  const isAuthenticated = !!token;
  const location = useLocation();
  const headerRef = React.useRef<HTMLDivElement | null>(null);

  const isActive = (path: string) => location.pathname === path;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  React.useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (!headerRef.current) return;
      const target = e.target as Node;
      if (!headerRef.current.contains(target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const categories = [
    { name: 'Movies', href: '/movies' },
    { name: 'Concerts', href: '/concerts' },
    { name: 'Sports', href: '/sports' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur-xl ${
        scrolled
          ? isDarkMode
            ? 'bg-gray-900/90 shadow-2xl border-b border-gray-800/50'
            : 'bg-white/90 shadow-2xl border-b border-gray-200/50'
          : 'bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10'
      }`}
      role="navigation"
    >
      <div ref={headerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Modern BookiX Logo */}
          <div className="flex items-center space-x-3 pr-4 md:pr-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg relative overflow-hidden"
                  animate={{
                    background: [
                      "linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)",
                      "linear-gradient(135deg, #8b5cf6, #ec4899, #f59e0b)",
                      "linear-gradient(135deg, #ec4899, #f59e0b, #3b82f6)",
                      "linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <motion.div
                    className="text-white font-bold text-lg"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    B
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{
                      x: ["-100%", "200%"]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  />
                </motion.div>
              </motion.div>
              <div className="flex flex-col">
                <motion.span 
                  className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent relative"
                  whileHover={{ scale: 1.02 }}
                >
                  BookiX
                  <motion.div
                    className="absolute -top-1 -right-2 flex items-center"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  >
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  </motion.div>
                </motion.span>
                <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} hidden md:block`}>
                  All-in-One Booking
                </span>
              </div>
            </Link>
          </div>

          {/* Enhanced Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2 lg:gap-4 xl:gap-6">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/')
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <span className="text-lg">🏠</span>
                Home
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/entertainment"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/entertainment')
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <span className="text-lg">🎟️</span>
                Entertainment
              </Link>
            </motion.div>

            {/* Conditional Categories Dropdown - Only on Entertainment page */}
            {isActive('/entertainment') && (
              <motion.div 
                className="relative" 
                role="presentation"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <button
                  onClick={() => setOpenDropdown(openDropdown === 'categories' ? null : 'categories')}
                  onMouseEnter={() => setOpenDropdown('categories')}
                  onMouseLeave={() => setOpenDropdown(null)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isDarkMode ? 'text-gray-300 hover:text-white hover:bg-gray-800/50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                  }`}
                >
                  <span className="text-lg">🎭</span>
                  Categories
                  <ChevronDown className="h-4 w-4" />
                </button>
                <AnimatePresence>
                  {openDropdown === 'categories' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute left-0 mt-2 w-56 rounded-2xl shadow-2xl border backdrop-blur-xl ${
                        isDarkMode ? 'bg-gray-800/90 border-gray-700' : 'bg-white/90 border-gray-200'
                      }`}
                      onMouseEnter={() => setOpenDropdown('categories')}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <div className="py-3">
                        {categories.map((item) => (
                          <Link
                            key={item.name}
                            to={item.href}
                            className={`flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 hover:scale-105 ${
                              isDarkMode ? 'text-gray-300 hover:bg-gray-700/50 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                          >
                            <span className="text-lg">
                              {item.name === 'Movies' ? '🎬' : item.name === 'Concerts' ? '🎶' : '🏟️'}
                            </span>
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/hotel-booking"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/hotel-booking')
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <span className="text-lg">🏨</span>
                Hotels
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/train-booking"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/train-booking')
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <span className="text-lg">🚆</span>
                Trains
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/flight-booking"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/flight-booking')
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <span className="text-lg">✈️</span>
                Flights
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/holiday-booking"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/holiday-booking')
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <span className="text-lg">🏖️</span>
                Holidays
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/bus-booking"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/bus-booking')
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <span className="text-lg">🚌</span>
                Buses
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive('/contact')
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                }`}
              >
                <Phone className="h-4 w-4" />
                Contact
              </Link>
            </motion.div>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            {/* Search Button */}
            <motion.button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`p-3 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                isSearchOpen
                  ? 'bg-blue-500/20 text-blue-500'
                  : isDarkMode
                  ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80'
              }`}
              aria-label="Search"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: isSearchOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <Search className="h-5 w-5" />
              </motion.div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                animate={{
                  x: ["-100%", "200%"]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 4
                }}
              />
            </motion.button>

            {/* Notifications */}
            <motion.button
              className={`p-3 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                isDarkMode
                  ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80'
              }`}
              aria-label="Notifications"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
              >
                <Bell className="h-5 w-5" />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>

            {/* Cart/Booking Icon */}
            <motion.button
              className={`p-3 rounded-2xl transition-all duration-300 relative ${
                isDarkMode
                  ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80'
              }`}
              aria-label="My Bookings"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <ShoppingBag className="h-5 w-5" />
              <motion.div
                className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xs text-white font-bold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                3
              </motion.div>
            </motion.button>

            {/* Language Selector */}
            <motion.button
              className={`p-3 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                isDarkMode
                  ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80'
              }`}
              aria-label="Language"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <Globe className="h-5 w-5" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -skew-x-12"
                animate={{
                  x: ["-100%", "200%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 6
                }}
              />
            </motion.button>

            {/* Enhanced Dark Mode Toggle */}
            <motion.button
              onClick={toggleDarkMode}
              className={`p-3 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                isDarkMode ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30' : 'bg-indigo-500/20 text-indigo-600 hover:bg-indigo-500/30'
              }`}
              aria-label="Toggle dark mode"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: isDarkMode ? 360 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </motion.div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                animate={{
                  x: ["-100%", "200%"]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              />
            </motion.button>

            {/* Auth Actions */}
            {!isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2 relative">
                <motion.button
                  onClick={() => setOpenDropdown(openDropdown === 'auth' ? null : 'auth')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium border-2 transition-all duration-300 ${
                    isDarkMode ? 'text-gray-200 border-gray-700 hover:bg-gray-800 hover:border-gray-600' : 'text-gray-700 border-gray-300 hover:bg-gray-100 hover:border-gray-400'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <LogIn className="h-4 w-4" /> Login
                </motion.button>
                <AnimatePresence>
                  {openDropdown === 'auth' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute right-0 top-12 w-48 rounded-2xl shadow-2xl border backdrop-blur-xl ${
                        isDarkMode ? 'bg-gray-800/90 border-gray-700' : 'bg-white/90 border-gray-200'
                      }`}
                    >
                      <div className="py-2">
                        <Link
                          to="/login"
                          onClick={() => setOpenDropdown(null)}
                          className={`flex items-center gap-2 px-4 py-3 text-sm transition-all duration-200 ${isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          <LogIn className="h-4 w-4" />
                          Login
                        </Link>
                        <Link
                          to="/signup"
                          onClick={() => setOpenDropdown(null)}
                          className={`flex items-center gap-2 px-4 py-3 text-sm transition-all duration-200 ${isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          <UserPlus className="h-4 w-4" />
                          Sign Up
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="relative">
                <motion.button
                  onClick={() => setOpenDropdown(openDropdown === 'user' ? null : 'user')}
                  className={`h-10 w-10 rounded-2xl flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                    isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User className="h-5 w-5" />
                </motion.button>
                <AnimatePresence>
                  {openDropdown === 'user' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute right-0 mt-2 w-48 rounded-2xl shadow-2xl border backdrop-blur-xl ${
                        isDarkMode ? 'bg-gray-800/90 border-gray-700' : 'bg-white/90 border-gray-200'
                      }`}
                    >
                      <div className="py-2">
                        {role === 'ADMIN' ? (
                          <Link to="/admin-dashboard" className={`block px-4 py-3 text-sm ${isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'}`}>Admin Dashboard</Link>
                        ) : (
                          <Link to="/user-dashboard" className={`block px-4 py-3 text-sm ${isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'}`}>My Tickets</Link>
                        )}
                        <Link to="/profile" className={`block px-4 py-3 text-sm ${isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'}`}>Profile</Link>
                        <button onClick={logout} className={`w-full text-left px-4 py-3 text-sm ${isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'}`}>Logout</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-3 rounded-2xl transition-all duration-300 ${
                isDarkMode ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80'
              }`}
              aria-label="Toggle menu"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
              className={`border-t backdrop-blur-md overflow-hidden ${
                isDarkMode ? 'border-gray-700/50 bg-gray-900/95' : 'border-gray-200/50 bg-white/95'
              }`}
            >
              <div className="py-4 px-4">
                <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
                  <div className="relative">
                    <motion.input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search for events, hotels, trains, flights..."
                      className={`w-full px-6 py-4 rounded-2xl text-lg border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${
                        isDarkMode
                          ? 'bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500/20'
                          : 'bg-white/80 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500/20'
                      }`}
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                      autoFocus
                    />
                    <motion.button
                      type="submit"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Search className="h-5 w-5" />
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 border-t backdrop-blur-xl shadow-2xl ${isDarkMode ? 'border-gray-700/50 bg-gray-900/95' : 'border-gray-200/50 bg-white/95'}`}
            >
              <div className="h-full overflow-y-auto overscroll-contain">
                <div className="py-6 px-4 space-y-3">
                  {[
                    { to: '/', icon: '🏠', label: 'Home', gradient: 'from-blue-500 to-purple-500' },
                    { to: '/entertainment', icon: '🎭', label: 'Entertainment', gradient: 'from-purple-500 to-pink-500' },
                    { to: '/hotel-booking', icon: '🏨', label: 'Hotel Booking', gradient: 'from-blue-500 to-cyan-500' },
                    { to: '/train-booking', icon: '🚂', label: 'Train Booking', gradient: 'from-green-500 to-emerald-500' },
                    { to: '/flight-booking', icon: '✈️', label: 'Flight Booking', gradient: 'from-sky-500 to-indigo-500' },
                    { to: '/holiday-booking', icon: '🏖️', label: 'Holiday Booking', gradient: 'from-pink-500 to-rose-500' },
                    { to: '/bus-booking', icon: '🚌', label: 'Bus Booking', gradient: 'from-red-500 to-orange-500' },
                    { to: '/contact', icon: '📞', label: 'Contact', gradient: 'from-emerald-500 to-teal-500' }
                  ].map((item, index) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: -30, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ 
                        delay: 0.1 + index * 0.08, 
                        duration: 0.4,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center px-5 py-4 rounded-2xl text-base font-medium transition-all duration-300 relative overflow-hidden group ${
                          isActive(item.to) 
                            ? `bg-gradient-to-r ${item.gradient} text-white shadow-xl` 
                            : isDarkMode 
                            ? 'text-gray-300 hover:bg-gray-800/60 hover:text-white border border-gray-700/50 hover:border-gray-600' 
                            : 'text-gray-700 hover:bg-gray-100/90 hover:text-gray-900 border border-gray-200/50 hover:border-gray-300'
                        }`}
                      >
                        <motion.span 
                          className="mr-4 text-xl"
                          whileHover={{ scale: 1.2, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          {item.icon}
                        </motion.span>
                        <span className="relative z-10">{item.label}</span>
                        {!isActive(item.to) && (
                          <motion.div
                            className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                          />
                        )}
                      </Link>
                    </motion.div>
                  ))}

                  {/* Categories for Entertainment page */}
                  {isActive('/entertainment') && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, scale: 0.95 }}
                      animate={{ opacity: 1, height: 'auto', scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                      className="ml-6 space-y-2 border-l-2 border-purple-500/30 pl-4"
                    >
                      <motion.div 
                        className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                      >
                        Categories
                      </motion.div>
                      {categories.map((category, index) => (
                        <motion.div
                          key={category.name}
                          initial={{ opacity: 0, x: -20, scale: 0.9 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{ 
                            delay: 0.8 + index * 0.1,
                            type: "spring",
                            stiffness: 200
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Link
                            to={category.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
                              isDarkMode 
                                ? 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200 border border-gray-700/30 hover:border-gray-600/50' 
                                : 'text-gray-600 hover:bg-gray-100/70 hover:text-gray-800 border border-gray-200/40 hover:border-gray-300/60'
                            }`}
                          >
                            <motion.span 
                              className="mr-3 text-lg"
                              whileHover={{ scale: 1.2, rotate: 10 }}
                              transition={{ type: "spring", stiffness: 400 }}
                            >
                              {category.name === 'Movies' ? '🎬' : category.name === 'Concerts' ? '🎶' : '🏟️'}
                            </motion.span>
                            <span className="relative z-10">{category.name}</span>
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                            />
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  {/* Auth Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.4, type: "spring" }}
                    className={`mt-8 pt-6 border-t space-y-4 ${isDarkMode ? 'border-gray-700/50' : 'border-gray-200/50'}`}
                  >
                    {!isAuthenticated ? (
                      <div className="space-y-4">
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Link
                            to="/login"
                            onClick={() => setIsMenuOpen(false)}
                            className={`flex items-center justify-center gap-3 w-full px-6 py-4 rounded-2xl text-base font-medium border-2 transition-all duration-300 relative overflow-hidden group ${
                              isDarkMode 
                                ? 'border-gray-600 text-gray-200 hover:bg-gray-800/60 hover:border-gray-500' 
                                : 'border-gray-300 text-gray-700 hover:bg-gray-100/90 hover:border-gray-400'
                            }`}
                          >
                            <LogIn className="h-5 w-5 relative z-10" /> 
                            <span className="relative z-10">Login</span>
                          </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Link
                            to="/signup"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-2xl text-base font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl"
                          >
                            <UserPlus className="h-5 w-5" /> Sign Up
                          </Link>
                        </motion.div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {role === 'ADMIN' ? (
                          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Link 
                              to="/admin-dashboard"
                              onClick={() => setIsMenuOpen(false)}
                              className={`flex items-center px-5 py-4 rounded-2xl text-base font-medium transition-all duration-300 border ${
                                isDarkMode ? 'text-gray-300 hover:bg-gray-800/60 hover:text-white border-gray-700/50' : 'text-gray-700 hover:bg-gray-100/90 hover:text-gray-900 border-gray-200/50'
                              }`}
                            >
                              <span className="mr-4 text-xl">👑</span> Admin Dashboard
                            </Link>
                          </motion.div>
                        ) : (
                          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Link 
                              to="/user-dashboard"
                              onClick={() => setIsMenuOpen(false)}
                              className={`flex items-center px-5 py-4 rounded-2xl text-base font-medium transition-all duration-300 border ${
                                isDarkMode ? 'text-gray-300 hover:bg-gray-800/60 hover:text-white border-gray-700/50' : 'text-gray-700 hover:bg-gray-100/90 hover:text-gray-900 border-gray-200/50'
                              }`}
                            >
                              <span className="mr-4 text-xl">🎫</span> My Tickets
                            </Link>
                          </motion.div>
                        )}
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Link 
                            to="/profile"
                            onClick={() => setIsMenuOpen(false)}
                            className={`flex items-center px-5 py-4 rounded-2xl text-base font-medium transition-all duration-300 border ${
                              isDarkMode ? 'text-gray-300 hover:bg-gray-800/60 hover:text-white border-gray-700/50' : 'text-gray-700 hover:bg-gray-100/90 hover:text-gray-900 border-gray-200/50'
                            }`}
                          >
                            <span className="mr-4 text-xl">👤</span> Profile
                          </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <button 
                            onClick={() => {
                              logout();
                              setIsMenuOpen(false);
                            }}
                            className={`flex items-center w-full px-5 py-4 rounded-2xl text-base font-medium transition-all duration-300 border ${
                              isDarkMode ? 'text-red-400 hover:bg-red-900/20 hover:text-red-300 border-red-800/50' : 'text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200/50'
                            }`}
                          >
                            <span className="mr-4 text-xl">🚪</span> Logout
                          </button>
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;