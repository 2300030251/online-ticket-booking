import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, Search, Clock, Wifi, Coffee, Snowflake, Star, ArrowRight } from 'lucide-react';

const BusBookingPage: React.FC = () => {
  const [searchData, setSearchData] = React.useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });

  const [filters, setFilters] = React.useState({
    busType: '',
    departureTime: '',
    priceRange: [0, 2000]
  });

  const buses = [
    {
      id: 1,
      operator: 'Volvo Express',
      type: 'AC Sleeper',
      from: 'New York',
      to: 'Washington DC',
      departureTime: '10:30 PM',
      arrivalTime: '6:30 AM',
      duration: '8h 00m',
      price: 45,
      seatsAvailable: 12,
      rating: 4.5,
      amenities: ['AC', 'WiFi', 'Charging Port', 'Blanket'],
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300'
    },
    {
      id: 2,
      operator: 'Luxury Travels',
      type: 'AC Semi-Sleeper',
      from: 'New York',
      to: 'Washington DC',
      departureTime: '11:45 PM',
      arrivalTime: '7:15 AM',
      duration: '7h 30m',
      price: 38,
      seatsAvailable: 8,
      rating: 4.3,
      amenities: ['AC', 'Snacks', 'Water'],
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=300'
    },
    {
      id: 3,
      operator: 'Swift Bus',
      type: 'Non-AC Seater',
      from: 'New York',
      to: 'Washington DC',
      departureTime: '9:00 AM',
      arrivalTime: '4:30 PM',
      duration: '7h 30m',
      price: 25,
      seatsAvailable: 20,
      rating: 4.1,
      amenities: ['Charging Port', 'Water'],
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300'
    },
    {
      id: 4,
      operator: 'Premium Coach',
      type: 'AC Volvo',
      from: 'New York',
      to: 'Washington DC',
      departureTime: '2:15 PM',
      arrivalTime: '9:45 PM',
      duration: '7h 30m',
      price: 52,
      seatsAvailable: 5,
      rating: 4.7,
      amenities: ['AC', 'WiFi', 'Entertainment', 'Meals'],
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=300'
    }
  ];

  const popularRoutes = [
    { from: 'New York', to: 'Boston', price: 35, duration: '4h 30m' },
    { from: 'Los Angeles', to: 'San Francisco', price: 42, duration: '6h 15m' },
    { from: 'Chicago', to: 'Detroit', price: 28, duration: '5h 00m' },
    { from: 'Miami', to: 'Orlando', price: 22, duration: '3h 45m' }
  ];

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'AC': return <Snowflake className="h-4 w-4" />;
      case 'WiFi': return <Wifi className="h-4 w-4" />;
      case 'Charging Port': return <span className="text-xs">🔌</span>;
      default: return <Coffee className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/80 to-orange-600/80" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200)'
          }}
        />
        
        {/* Animated Bus Icon */}
        <motion.div
          className="absolute top-20 left-10 text-white/30"
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="text-4xl">🚌</span>
        </motion.div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Book Your Bus Journey
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl mb-8 opacity-90"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comfortable, safe, and affordable bus travel across the country
          </motion.p>
        </div>
      </section>

      {/* Search Panel */}
      <section className="relative -mt-16 z-20 max-w-6xl mx-auto px-4">
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-6 md:p-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Departure city"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  value={searchData.from}
                  onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Destination city"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  value={searchData.to}
                  onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Departure Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  value={searchData.date}
                  onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
              <div className="relative">
                <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <select
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none"
                  value={searchData.passengers}
                  onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
                >
                  {[1,2,3,4,5,6].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <motion.button
            className="w-full mt-6 bg-gradient-to-r from-red-600 to-orange-600 text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Search className="h-5 w-5" />
            Search Buses
          </motion.button>
        </motion.div>
      </section>

      {/* Bus Listings */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Available Buses
          </h2>
          <p className="text-lg text-gray-600">Choose from our comfortable and reliable bus services</p>
        </motion.div>

        <div className="space-y-6">
          {buses.map((bus, index) => (
            <motion.div
              key={bus.id}
              className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={bus.image}
                      alt={bus.operator}
                      className="w-24 h-16 object-cover rounded-xl"
                    />
                  </div>
                  
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{bus.operator}</h3>
                      <p className="text-gray-600 mb-2">{bus.type}</p>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{bus.rating}</span>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-4 mb-2">
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-800">{bus.departureTime}</p>
                          <p className="text-sm text-gray-600">{bus.from}</p>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400">
                          <div className="w-8 border-t border-gray-300"></div>
                          <ArrowRight className="h-4 w-4" />
                          <div className="w-8 border-t border-gray-300"></div>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-800">{bus.arrivalTime}</p>
                          <p className="text-sm text-gray-600">{bus.to}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
                        <Clock className="h-4 w-4" />
                        {bus.duration}
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-2xl font-bold text-red-600 mb-1">${bus.price}</p>
                      <p className="text-sm text-green-600 mb-3">{bus.seatsAvailable} seats available</p>
                      <motion.button
                        className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Book Now
                      </motion.button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex flex-wrap gap-3">
                    {bus.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                        {getAmenityIcon(amenity)}
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-20 bg-gradient-to-r from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Popular Routes
            </h2>
            <p className="text-lg text-gray-600">Most traveled bus routes</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {route.from} → {route.to}
                  </h3>
                  <p className="text-gray-600 mb-2">Duration: {route.duration}</p>
                  <p className="text-xl font-bold text-red-600">Starting from ${route.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusBookingPage;