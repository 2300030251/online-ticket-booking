import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Plane, Clock, ArrowRight, Filter, ChevronDown, Wifi, Coffee, Tv, Star, TrendingUp } from 'lucide-react';

interface Flight {
  id: string;
  airline: string;
  logo: string;
  flightNumber: string;
  departure: { time: string; airport: string; city: string };
  arrival: { time: string; airport: string; city: string };
  duration: string;
  stops: number;
  price: { economy: number; business: number; first: number };
  amenities: string[];
  aircraft: string;
  rating: number;
}

const FlightBookingPage: React.FC = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departure: '',
    return: '',
    passengers: 1,
    tripType: 'roundtrip'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<string | null>(null);

  const mockFlights: Flight[] = [
    {
      id: '1',
      airline: 'Emirates',
      logo: '🇦🇪',
      flightNumber: 'EK 142',
      departure: { time: '14:30', airport: 'JFK', city: 'New York' },
      arrival: { time: '18:45+1', airport: 'DXB', city: 'Dubai' },
      duration: '12h 15m',
      stops: 0,
      price: { economy: 899, business: 2499, first: 4999 },
      amenities: ['wifi', 'entertainment', 'meals'],
      aircraft: 'Boeing 777-300ER',
      rating: 4.8
    },
    {
      id: '2',
      airline: 'Singapore Airlines',
      logo: '🇸🇬',
      flightNumber: 'SQ 25',
      departure: { time: '23:55', airport: 'JFK', city: 'New York' },
      arrival: { time: '05:20+2', airport: 'SIN', city: 'Singapore' },
      duration: '18h 25m',
      stops: 0,
      price: { economy: 1299, business: 3999, first: 7999 },
      amenities: ['wifi', 'entertainment', 'meals'],
      aircraft: 'Airbus A350-900',
      rating: 4.9
    },
    {
      id: '3',
      airline: 'Qatar Airways',
      logo: '🇶🇦',
      flightNumber: 'QR 702',
      departure: { time: '08:15', airport: 'JFK', city: 'New York' },
      arrival: { time: '14:30+1', airport: 'DOH', city: 'Doha' },
      duration: '13h 15m',
      stops: 0,
      price: { economy: 799, business: 2299, first: 4499 },
      amenities: ['wifi', 'entertainment', 'meals'],
      aircraft: 'Boeing 787-9',
      rating: 4.7
    }
  ];

  useEffect(() => {
    setFlights(mockFlights);
  }, []);

  const amenityIcons = {
    wifi: <Wifi className="h-4 w-4" />,
    entertainment: <Tv className="h-4 w-4" />,
    meals: <Coffee className="h-4 w-4" />
  };

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 right-20 text-6xl opacity-20"
        animate={{
          x: [0, 100, 0],
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ✈️
      </motion.div>
      <motion.div
        className="absolute bottom-40 left-20 text-4xl opacity-10"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 180, 360],
          transition: { duration: 8, repeat: Infinity }
        }}
      >
        ☁️
      </motion.div>

      {/* Hero Section */}
      <section className="relative h-[80vh] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-sky-600/90 to-indigo-600/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200)'
          }}
        />
        
        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div 
            className="text-center text-white px-4 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="text-8xl mb-6"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✈️
            </motion.div>
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Fly Anywhere
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-8 opacity-90"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Discover the world with premium flight experiences
            </motion.p>

            {/* Search Bar */}
            <motion.div
              className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl max-w-6xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Trip Type Toggle */}
              <div className="flex justify-center mb-6">
                <div className="bg-gray-100 rounded-full p-1 flex">
                  {['roundtrip', 'oneway'].map((type) => (
                    <motion.button
                      key={type}
                      onClick={() => setSearchData({...searchData, tripType: type})}
                      className={`px-6 py-2 rounded-full font-medium transition-all ${
                        searchData.tripType === type
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'text-gray-600 hover:text-blue-600'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {type === 'roundtrip' ? 'Round Trip' : 'One Way'}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="From"
                    value={searchData.from}
                    onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                    className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 font-medium"
                  />
                </motion.div>
                <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="To"
                    value={searchData.to}
                    onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                    className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 font-medium"
                  />
                </motion.div>
                <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="date"
                    value={searchData.departure}
                    onChange={(e) => setSearchData({...searchData, departure: e.target.value})}
                    className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 font-medium"
                  />
                </motion.div>
                {searchData.tripType === 'roundtrip' && (
                  <motion.div 
                    className="relative" 
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      value={searchData.return}
                      onChange={(e) => setSearchData({...searchData, return: e.target.value})}
                      className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 font-medium"
                    />
                  </motion.div>
                )}
                <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                  <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <select
                    value={searchData.passengers}
                    onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
                    className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 font-medium"
                  >
                    <option value={1}>1 Passenger</option>
                    <option value={2}>2 Passengers</option>
                    <option value={3}>3 Passengers</option>
                    <option value={4}>4 Passengers</option>
                  </select>
                </motion.div>
                <motion.button
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Search className="h-5 w-5" />
                  Search
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Flight Listings */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="flex justify-between items-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="h-6 w-6 text-blue-600" />
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                Best Flights ({flights.length})
              </h2>
            </div>
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Filter className="h-5 w-5" />
              Filters
              <motion.div
                animate={{ rotate: showFilters ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="h-4 w-4" />
              </motion.div>
            </motion.button>
          </motion.div>

          {/* Flight Cards */}
          <AnimatePresence>
            <motion.div 
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
            >
              {flights.map((flight, index) => (
                <motion.div
                  key={flight.id}
                  className={`bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 border-2 ${
                    selectedFlight === flight.id ? 'border-blue-500 ring-4 ring-blue-200' : 'border-transparent'
                  }`}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  onClick={() => setSelectedFlight(selectedFlight === flight.id ? null : flight.id)}
                  layout
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Airline Info */}
                    <div className="lg:col-span-3">
                      <motion.div 
                        className="flex items-center gap-4 mb-3"
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="text-4xl">{flight.logo}</div>
                        <div>
                          <h3 className="font-bold text-xl text-gray-900 dark:text-white">
                            {flight.airline}
                          </h3>
                          <p className="text-gray-500">{flight.flightNumber}</p>
                        </div>
                      </motion.div>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{flight.rating}</span>
                        <span className="text-sm text-gray-500">({flight.aircraft})</span>
                      </div>
                    </div>

                    {/* Flight Route */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center justify-between">
                        <motion.div 
                          className="text-center"
                          whileHover={{ scale: 1.1 }}
                        >
                          <div className="text-3xl font-bold text-gray-900 dark:text-white">
                            {flight.departure.time}
                          </div>
                          <div className="text-sm text-gray-500">{flight.departure.airport}</div>
                          <div className="text-xs text-gray-400">{flight.departure.city}</div>
                        </motion.div>
                        
                        <div className="flex-1 mx-6">
                          <div className="relative">
                            <div className="h-px bg-gradient-to-r from-blue-300 to-indigo-300 w-full"></div>
                            <motion.div 
                              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 rounded-full p-2"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            >
                              <Plane className="h-4 w-4 text-white" />
                            </motion.div>
                          </div>
                          <div className="text-center mt-2">
                            <div className="text-sm font-medium text-gray-600">{flight.duration}</div>
                            <div className="text-xs text-gray-400">
                              {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                            </div>
                          </div>
                        </div>
                        
                        <motion.div 
                          className="text-center"
                          whileHover={{ scale: 1.1 }}
                        >
                          <div className="text-3xl font-bold text-gray-900 dark:text-white">
                            {flight.arrival.time}
                          </div>
                          <div className="text-sm text-gray-500">{flight.arrival.airport}</div>
                          <div className="text-xs text-gray-400">{flight.arrival.city}</div>
                        </motion.div>
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="lg:col-span-4">
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <motion.div 
                          className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl"
                          whileHover={{ scale: 1.05, backgroundColor: "#3B82F6", color: "white" }}
                        >
                          <div className="text-xs text-gray-500">Economy</div>
                          <div className="font-bold">${flight.price.economy}</div>
                        </motion.div>
                        <motion.div 
                          className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl"
                          whileHover={{ scale: 1.05, backgroundColor: "#8B5CF6", color: "white" }}
                        >
                          <div className="text-xs text-gray-500">Business</div>
                          <div className="font-bold">${flight.price.business}</div>
                        </motion.div>
                        <motion.div 
                          className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl"
                          whileHover={{ scale: 1.05, backgroundColor: "#F59E0B", color: "white" }}
                        >
                          <div className="text-xs text-gray-500">First</div>
                          <div className="font-bold">${flight.price.first}</div>
                        </motion.div>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-4">
                        {flight.amenities.map((amenity) => (
                          <motion.div 
                            key={amenity} 
                            className="text-gray-400"
                            whileHover={{ scale: 1.2, color: "#3B82F6" }}
                          >
                            {amenityIcons[amenity as keyof typeof amenityIcons]}
                          </motion.div>
                        ))}
                      </div>
                      
                      <motion.button
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Select Flight
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Load More */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white px-12 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Load More Flights
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FlightBookingPage;