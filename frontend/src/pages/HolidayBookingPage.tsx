import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Search, Star, Clock, Plane, Camera } from 'lucide-react';

const HolidayBookingPage: React.FC = () => {
  const [searchData, setSearchData] = React.useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    travelers: 2,
    rooms: 1
  });

  const packages = [
    {
      id: 1,
      title: 'Bali Paradise Getaway',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400',
      duration: '5 Days / 4 Nights',
      price: 899,
      originalPrice: 1199,
      rating: 4.8,
      location: 'Bali, Indonesia'
    },
    {
      id: 2,
      title: 'Swiss Alps Adventure',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      duration: '7 Days / 6 Nights',
      price: 1299,
      originalPrice: 1599,
      rating: 4.9,
      location: 'Switzerland'
    },
    {
      id: 3,
      title: 'Maldives Beach Resort',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400',
      duration: '4 Days / 3 Nights',
      price: 1599,
      originalPrice: 1999,
      rating: 4.7,
      location: 'Maldives'
    },
    {
      id: 4,
      title: 'Tokyo Cultural Experience',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
      duration: '6 Days / 5 Nights',
      price: 1099,
      originalPrice: 1399,
      rating: 4.6,
      location: 'Tokyo, Japan'
    }
  ];

  const destinations = [
    { name: 'Paris', image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=300' },
    { name: 'Dubai', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300' },
    { name: 'New York', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300' },
    { name: 'London', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=300' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-purple-600/80" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200)'
          }}
        />
        
        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 text-white/30"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Plane size={40} />
        </motion.div>
        <motion.div
          className="absolute bottom-32 right-20 text-white/30"
          animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Camera size={35} />
        </motion.div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Plan Your Perfect Holiday
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 opacity-90"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Book all-inclusive packages, hotels, flights, and more
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl font-semibold text-lg hover:scale-105 transition-transform shadow-xl">
              Explore Holidays
            </button>
            <button className="px-8 py-4 bg-white/20 backdrop-blur-md rounded-2xl font-semibold text-lg hover:bg-white/30 transition-all border border-white/30">
              Book Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* Search Panel */}
      <section className="relative -mt-20 z-20 max-w-6xl mx-auto px-4">
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-6 md:p-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchData.destination}
                  onChange={(e) => setSearchData({...searchData, destination: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchData.checkIn}
                  onChange={(e) => setSearchData({...searchData, checkIn: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchData.checkOut}
                  onChange={(e) => setSearchData({...searchData, checkOut: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Travelers</label>
              <div className="relative">
                <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <select
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                  value={searchData.travelers}
                  onChange={(e) => setSearchData({...searchData, travelers: parseInt(e.target.value)})}
                >
                  {[1,2,3,4,5,6].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Traveler' : 'Travelers'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <motion.button
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Search className="h-5 w-5" />
            Search Holidays
          </motion.button>
        </motion.div>
      </section>

      {/* Holiday Packages */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Featured Holiday Packages
          </h2>
          <p className="text-xl text-gray-600">Discover amazing destinations with our curated packages</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Save ${pkg.originalPrice - pkg.price}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {pkg.rating}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
                <p className="text-gray-600 mb-2 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {pkg.location}
                </p>
                <p className="text-gray-600 mb-4 flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {pkg.duration}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">${pkg.price}</span>
                    <span className="text-gray-400 line-through ml-2">${pkg.originalPrice}</span>
                  </div>
                </div>
                <motion.button
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Top Destinations
            </h2>
            <p className="text-xl text-gray-600">Explore the world's most beautiful places</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {destinations.map((dest, index) => (
              <motion.div
                key={dest.name}
                className="relative group cursor-pointer overflow-hidden rounded-3xl h-64"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{dest.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HolidayBookingPage;