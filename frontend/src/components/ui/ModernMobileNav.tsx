import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Hotel, Train, Plane, Info, Phone, Sun, Moon } from 'lucide-react';

interface ModernMobileNavProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const ModernMobileNav: React.FC<ModernMobileNavProps> = ({ isDarkMode, toggleDarkMode }) => {
  const location = useLocation();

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
    <nav className={`fixed bottom-0 left-0 right-0 z-50 ${
      isDarkMode ? 'bg-gray-900/95 border-gray-700' : 'bg-white/95 border-gray-200'
    } backdrop-blur-xl border-t shadow-2xl`}>
      <div className="flex items-center justify-between px-2 py-2 overflow-x-auto scrollbar-hide">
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
          onClick={toggleDarkMode}
          className={`flex flex-col items-center justify-center min-w-16 px-2 py-2 rounded-xl transition-all duration-200 ${
            isDarkMode
              ? 'text-gray-400 hover:text-white hover:bg-gray-800'
              : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
          }`}
        >
          {isDarkMode ? <Sun className="h-5 w-5 mb-1" /> : <Moon className="h-5 w-5 mb-1" />}
          <span className="text-xs font-medium">Theme</span>
        </button>
      </div>
    </nav>
  );
};

export default ModernMobileNav;