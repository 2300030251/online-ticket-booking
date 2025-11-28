import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EntertainmentPage from './pages/EntertainmentPage';
import HotelBookingPage from './pages/HotelBookingPage';
import TrainBookingPage from './pages/TrainBookingPage';
import FlightBookingPage from './pages/FlightBookingPage';
import HolidayBookingPage from './pages/HolidayBookingPage';
import BusBookingPage from './pages/BusBookingPage';
import LiveTrainStatusPage from './pages/LiveTrainStatusPage';
import TrendingEvents from './components/home/TrendingEvents';
import EventDetailsPage from './pages/EventDetailsPage';
import SeatSelectionPage from './pages/SeatSelectionPage';
import CheckoutPage from './pages/CheckoutPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MovieEventsPage from './pages/MovieEventsPage';
import ConcertEventsPage from './pages/ConcertEventsPage';
import SportEventsPage from './pages/SportEventsPage';
import About from './pages/About';
import Contact from './pages/Contact';
import ModernHeader from './components/layout/ModernHeader';
import Footer from './components/layout/Footer';
import MobileBottomNav from './components/ui/MobileBottomNav';


import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { LoadingProvider } from './contexts/LoadingContext';
import PageTransition from './components/animations/PageTransition';
import SmoothScroll from './components/animations/SmoothScroll';
// RequireAuth is not used here; protected routes use RequireRole / RoleBasedRedirect
import RequireRole from './components/auth/RequireRole';
import RoleBasedRedirect from './components/auth/RoleBasedRedirect';

function App() {
  // We'll use the ThemeProvider's context instead of managing state here

  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <LoadingProvider>
            <AppContent />
          </LoadingProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

// Separate component to use the ThemeContext
const AppContent = () => {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <SmoothScroll>
      <div className={`min-h-screen ${isDark ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
        {/* Desktop Header */}
        <div className="hidden md:block">
          <ModernHeader isDarkMode={isDark} toggleDarkMode={toggleTheme} />
        </div>
        
        <main id="main-content" className="min-h-screen pt-0 md:pt-16 pb-20 md:pb-0" tabIndex={-1}>
          <AnimatePresence mode="wait">
            <Routes>
            <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
            <Route path="/entertainment" element={<PageTransition><EntertainmentPage /></PageTransition>} />
            <Route path="/hotel-booking" element={<PageTransition><HotelBookingPage /></PageTransition>} />
            <Route path="/train-booking" element={<PageTransition><TrainBookingPage /></PageTransition>} />
            <Route path="/flight-booking" element={<PageTransition><FlightBookingPage /></PageTransition>} />
            <Route path="/holiday-booking" element={<PageTransition><HolidayBookingPage /></PageTransition>} />
            <Route path="/bus-booking" element={<PageTransition><BusBookingPage /></PageTransition>} />
            <Route path="/live-train-status" element={<PageTransition><LiveTrainStatusPage /></PageTransition>} />
            <Route path="/event" element={<PageTransition><EventsPage /></PageTransition>} />
            <Route path="/trending" element={<PageTransition><TrendingEvents /></PageTransition>} />
            <Route path="/event/:id" element={<PageTransition><EventDetailsPage /></PageTransition>} />
            <Route path="/event/:id/seats" element={<RequireRole role={'USER'}><PageTransition><SeatSelectionPage /></PageTransition></RequireRole>} />
            <Route path="/checkout" element={<RequireRole role={'USER'}><PageTransition><CheckoutPage /></PageTransition></RequireRole>} />
            <Route path="/checkout/:id" element={<RequireRole role={'USER'}><PageTransition><CheckoutPage /></PageTransition></RequireRole>} />
            <Route path="/login" element={<PageTransition>{React.createElement(require('./pages/Login').default)}</PageTransition>} />
            <Route path="/signup" element={<PageTransition>{React.createElement(require('./pages/Signup').default)}</PageTransition>} />
            <Route path="/user-dashboard" element={<RoleBasedRedirect allowedRoles={['USER']}><PageTransition><UserDashboard /></PageTransition></RoleBasedRedirect>} />
            <Route path="/profile" element={<RoleBasedRedirect allowedRoles={['USER']}><PageTransition><UserDashboard /></PageTransition></RoleBasedRedirect>} />
            <Route path="/admin-dashboard" element={<RoleBasedRedirect allowedRoles={['ADMIN']}><PageTransition><AdminDashboard /></PageTransition></RoleBasedRedirect>} />
            <Route path="/movies" element={<PageTransition><MovieEventsPage /></PageTransition>} />
            <Route path="/concerts" element={<PageTransition><ConcertEventsPage /></PageTransition>} />
            <Route path="/sports" element={<PageTransition><SportEventsPage /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>
        {/* Desktop Footer */}
        <div className="hidden md:block">
          <Footer isDarkMode={isDark} />
        </div>
        
        {/* Mobile Bottom Navigation */}
        <MobileBottomNav isDarkMode={isDark} toggleDarkMode={toggleTheme} />
        

      </div>
    </SmoothScroll>
  );
}

export default App;
