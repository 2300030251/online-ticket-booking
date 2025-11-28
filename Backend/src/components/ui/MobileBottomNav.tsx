import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Hotel, Train, Plane, Info, Phone, User, Sun, Moon, MoreHorizontal, X } from 'lucide-react';

interface MobileBottomNavProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ isDarkMode, toggleDarkMode }) => {
  const location = useLocation();
  const [showSidebar, setShowSidebar] = React.useState(false);

  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/entertainment', label: 'Entertainment', icon: Calendar },
    { to: '/hotel-booking', label: 'Hotels', icon: Hotel },
    { to: '/train-booking', label: 'Trains', icon: Train },
    { to: '/flight-booking', label: 'Flights', icon: Plane },
    { to: '/events', label: 'Events', icon: Calendar },

    { to: '/about', label: 'About', icon: Info },
    { to: '/contact', label: 'Contact', icon: Phone },
  ];

  return (
    <>
      {/* Sidebar Overlay */}
      {showSidebar && (
        <div 
          className="fixed inset-0 bg-black/50 md:hidden" 
          style={{ zIndex: 9998 }}
          onClick={() => setShowSidebar(false)}
        />
      )}
      
      {/* Right Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-80 transform transition-all duration-500 ease-out md:hidden ${
        showSidebar ? 'translate-x-0 scale-100 opacity-100' : 'translate-x-full scale-95 opacity-0'
      } ${
        isDarkMode ? 'bg-gray-900/95' : 'bg-white/95'
      } backdrop-blur-xl shadow-2xl border-l ${
        isDarkMode ? 'border-gray-700/50' : 'border-gray-200/50'
      }`} style={{ zIndex: 9999 }}>
        <div className={`flex items-center justify-between p-6 border-b ${
          isDarkMode ? 'border-gray-700/50' : 'border-gray-200/50'
        } backdrop-blur-sm`}>
          <h2 className={`text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}>Menu</h2>
          <button
            onClick={() => setShowSidebar(false)}
            className={`p-3 rounded-full transition-all duration-200 hover:scale-110 ${
              isDarkMode ? 'hover:bg-gray-800/50 text-gray-400 hover:text-white' : 'hover:bg-gray-100/50 text-gray-600 hover:text-gray-900'
            } hover:rotate-90`}
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-3">
          <Link
            to="/profile"
            onClick={() => setShowSidebar(false)}
            className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:translate-x-2 ${
              isDarkMode ? 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-gray-700/50 hover:text-white' : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600'
            } group`}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 ${
              isDarkMode ? 'bg-gray-800 group-hover:bg-blue-600' : 'bg-gray-100 group-hover:bg-blue-600'
            }`}>
              <User className={`h-5 w-5 transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-white'
              }`} />
            </div>
            <span className="font-medium">Profile</span>
          </Link>
          
          <button
            onClick={() => {
              toggleDarkMode();
              setShowSidebar(false);
            }}
            className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:translate-x-2 w-full text-left ${
              isDarkMode ? 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-gray-700/50 hover:text-white' : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600'
            } group`}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-180 ${
              isDarkMode ? 'bg-gray-800 group-hover:bg-yellow-500' : 'bg-gray-100 group-hover:bg-yellow-500'
            }`}>
              {isDarkMode ? <Sun className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors duration-300" /> : <Moon className="h-5 w-5 text-gray-600 group-hover:text-white transition-colors duration-300" />}
            </div>
            <span className="font-medium">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          
          <Link
            to="/login"
            onClick={() => setShowSidebar(false)}
            className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:translate-x-2 ${
              isDarkMode ? 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-gray-700/50 hover:text-white' : 'text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-600'
            } group`}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1 ${
              isDarkMode ? 'bg-gray-800 group-hover:bg-green-600' : 'bg-gray-100 group-hover:bg-green-600'
            }`}>
              <span className={`h-5 w-5 flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-white'
              }`}>→</span>
            </div>
            <span className="font-medium">Login</span>
          </Link>
          
          <Link
            to="/signup"
            onClick={() => setShowSidebar(false)}
            className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:translate-x-2 ${
              isDarkMode ? 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-gray-700/50 hover:text-white' : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-600'
            } group`}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-90 ${
              isDarkMode ? 'bg-gray-800 group-hover:bg-purple-600' : 'bg-gray-100 group-hover:bg-purple-600'
            }`}>
              <span className={`h-5 w-5 flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-white'
              }`}>+</span>
            </div>
            <span className="font-medium">Sign Up</span>
          </Link>
          
          <button
            onClick={() => {
              setShowSidebar(false);
              // Add logout logic here
            }}
            className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:translate-x-2 w-full text-left ${
              isDarkMode ? 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-gray-700/50 hover:text-white' : 'text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:text-red-600'
            } group`}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:-translate-x-1 ${
              isDarkMode ? 'bg-gray-800 group-hover:bg-red-600' : 'bg-gray-100 group-hover:bg-red-600'
            }`}>
              <span className={`h-5 w-5 flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-white'
              }`}>←</span>
            </div>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    
      <nav className={`fixed bottom-0 left-0 right-0 ${
        isDarkMode ? 'bg-gray-900/95 border-gray-700' : 'bg-white/95 border-gray-200'
      } backdrop-blur-xl border-t shadow-2xl md:hidden`} style={{ zIndex: 9997 }}>
      <div className="flex items-center px-2 py-2 overflow-x-auto scrollbar-hide space-x-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;
          
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center min-w-16 px-2 py-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : isDarkMode
                  ? 'text-gray-400 hover:text-white hover:bg-gray-800'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
        
        <button
          onClick={() => setShowSidebar(true)}
          className={`flex flex-col items-center justify-center min-w-16 px-2 py-2 rounded-xl transition-all duration-200 ${
            isDarkMode
              ? 'text-gray-400 hover:text-white hover:bg-gray-800'
              : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
          }`}
        >
          <MoreHorizontal className="h-5 w-5 mb-1" />
          <span className="text-xs font-medium">More</span>
        </button>
      </div>
      </nav>
    </>
  );
};

export default MobileBottomNav;