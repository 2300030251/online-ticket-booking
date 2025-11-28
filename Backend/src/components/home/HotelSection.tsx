import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, Star, Wifi, Coffee, Car, Waves, Award, ArrowRight } from 'lucide-react';

interface Hotel {
  id: string;
  name: string;
  image: string;
  rating: number;
  price: number;
  location: string;
  amenities: string[];
  badge?: string;
  popular?: boolean;
}

const HotelSection: React.FC = () => {
  const [searchData, setSearchData] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  const featuredHotels: Hotel[] = [
    {
      id: '1',
      name: 'Grand Palace Hotel',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
      rating: 4.8,
      price: 299,
      location: 'Downtown',
      amenities: ['wifi', 'breakfast', 'pool', 'parking'],
      badge: 'Top Rated',
      popular: true
    },
    {
      id: '2',
      name: 'Ocean View Resort',
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400',
      rating: 4.6,
      price: 199,
      location: 'Beachfront',
      amenities: ['wifi', 'pool', 'breakfast'],
      badge: 'Popular'
    },
    {
      id: '3',
      name: 'City Center Inn',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
      rating: 4.2,
      price: 149,
      location: 'City Center',
      amenities: ['wifi', 'parking']
    },
    {
      id: '4',
      name: 'Mountain Lodge',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
      rating: 4.5,
      price: 179,
      location: 'Mountain View',
      amenities: ['wifi', 'breakfast', 'parking']
    }
  ];

  const amenityIcons = {
    wifi: <Wifi className="h-4 w-4" />,
    breakfast: <Coffee className="h-4 w-4" />,
    pool: <Waves className="h-4 w-4" />,
    parking: <Car className="h-4 w-4" />
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#d4e9f0] via-[#d4e9f0] to-[#69949c] relative overflow-hidden">
      {/* Background Animation */}
      <motion.div
        className="absolute top-20 right-10 w-40 h-40 rounded-full bg-[#1d91cc]/20 blur-2xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          y: [0, 20, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-10 left-20 w-32 h-32 rounded-full bg-[#105274]/20 blur-2xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 40, 0],
          y: [0, -25, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#105274] via-[#1d91cc] to-[#69949c] bg-clip-text text-transparent"
            whileHover={{ scale: 1.02 }}
          >
            Find the Perfect Hotel
          </motion.h2>
          <p className="text-lg md:text-xl text-[#105274] max-w-2xl mx-auto">
            Discover and book hotels at the best prices worldwide
          </p>
        </motion.div>

        {/* Quick Search */}
        <motion.div
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ y: -5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Where to stay?"
                value={searchData.location}
                onChange={(e) => setSearchData({...searchData, location: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </motion.div>
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={searchData.checkIn}
                onChange={(e) => setSearchData({...searchData, checkIn: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </motion.div>
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={searchData.checkOut}
                onChange={(e) => setSearchData({...searchData, checkOut: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </motion.div>
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={searchData.guests}
                onChange={(e) => setSearchData({...searchData, guests: parseInt(e.target.value)})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
              </select>
            </motion.div>
            <Link to="/hotel-booking">
              <motion.button
                className="w-full bg-gradient-to-r from-orange-500 to-blue-500 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Search Hotels
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Featured Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredHotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              className="group bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-48">
                <motion.img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  whileHover={{ scale: 1.1 }}
                />
                
                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />

                {/* Badge */}
                {hotel.badge && (
                  <motion.div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg ${
                      hotel.popular ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                    }`}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                  >
                    {hotel.popular && <Award className="inline h-3 w-3 mr-1" />}
                    {hotel.badge}
                  </motion.div>
                )}

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1 text-xs font-bold">{hotel.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {hotel.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4 flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {hotel.location}
                </p>

                {/* Amenities */}
                <div className="flex items-center gap-3 mb-4">
                  {hotel.amenities.map((amenity, idx) => (
                    <motion.div
                      key={amenity}
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      {amenityIcons[amenity as keyof typeof amenityIcons]}
                    </motion.div>
                  ))}
                </div>

                {/* Price and Button */}
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                      ${hotel.price}
                    </span>
                    <span className="text-gray-500 text-sm">/night</span>
                  </div>
                  <Link to={`/hotel-booking`}>
                    <motion.button
                      className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 hover:opacity-100 transition-opacity duration-300"
                        whileHover={{ opacity: 1 }}
                      />
                      <span className="relative z-10">Book Now</span>
                      
                      {/* Ripple Effect */}
                      <motion.div
                        className="absolute inset-0 bg-white/20 rounded-xl scale-0"
                        whileTap={{
                          scale: [0, 1, 0],
                          transition: { duration: 0.4 }
                        }}
                      />
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
        >
          <Link to="/hotel-booking">
            <motion.button
              className="bg-gradient-to-r from-orange-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 mx-auto"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Hotels
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="h-5 w-5" />
              </motion.div>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HotelSection;