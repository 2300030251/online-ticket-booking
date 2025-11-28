import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Wifi, Snowflake, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const BusSection: React.FC = () => {
  const buses = [
    {
      id: 1,
      operator: 'Volvo Express',
      type: 'AC Sleeper',
      route: 'New York → Washington DC',
      departureTime: '10:30 PM',
      arrivalTime: '6:30 AM',
      duration: '8h 00m',
      price: 45,
      rating: 4.5,
      amenities: ['AC', 'WiFi', 'Charging'],
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300'
    },
    {
      id: 2,
      operator: 'Luxury Travels',
      type: 'AC Semi-Sleeper',
      route: 'Los Angeles → San Francisco',
      departureTime: '11:45 PM',
      arrivalTime: '5:15 AM',
      duration: '5h 30m',
      price: 42,
      rating: 4.3,
      amenities: ['AC', 'Snacks', 'Water'],
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=300'
    },
    {
      id: 3,
      operator: 'Swift Bus',
      type: 'AC Volvo',
      route: 'Chicago → Detroit',
      departureTime: '9:00 AM',
      arrivalTime: '2:00 PM',
      duration: '5h 00m',
      price: 28,
      rating: 4.1,
      amenities: ['AC', 'Charging'],
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300'
    },
    {
      id: 4,
      operator: 'Premium Coach',
      type: 'Luxury AC',
      route: 'Miami → Orlando',
      departureTime: '2:15 PM',
      arrivalTime: '6:00 PM',
      duration: '3h 45m',
      price: 22,
      rating: 4.7,
      amenities: ['AC', 'WiFi', 'Entertainment'],
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=300'
    }
  ];

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'AC': return <Snowflake className="h-3 w-3" />;
      case 'WiFi': return <Wifi className="h-3 w-3" />;
      default: return <span className="text-xs">🔌</span>;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#d4e9f0] via-[#d4e9f0] to-[#69949c] relative overflow-hidden">
      {/* Background Elements */}
      <motion.div
        className="absolute top-20 left-10 text-red-200"
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <span className="text-4xl">🚌</span>
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-20 text-orange-200"
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <span className="text-3xl">🛣️</span>
      </motion.div>
      <motion.div
        className="absolute top-1/2 right-10 text-red-200"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span className="text-2xl">🚏</span>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Book Your Bus Ride
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Find buses for all routes at the best prices
          </motion.p>
        </motion.div>

        {/* Bus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {buses.map((bus, index) => (
            <motion.div
              key={bus.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={bus.image}
                  alt={bus.operator}
                  className="w-full h-32 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  {bus.rating}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{bus.operator}</h3>
                <p className="text-sm text-gray-600 mb-3">{bus.type}</p>
                
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-800 mb-2">{bus.route}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{bus.departureTime}</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 border-t border-gray-300"></div>
                      <ArrowRight className="h-3 w-3" />
                      <div className="w-4 border-t border-gray-300"></div>
                    </div>
                    <span>{bus.arrivalTime}</span>
                  </div>
                  <p className="text-xs text-gray-500 text-center mt-1 flex items-center justify-center gap-1">
                    <Clock className="h-3 w-3" />
                    {bus.duration}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {bus.amenities.slice(0, 3).map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-700">
                      {getAmenityIcon(amenity)}
                      <span className="hidden sm:inline">{amenity}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-red-600">${bus.price}</span>
                </div>
                
                <motion.button
                  className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-xl font-semibold relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">Book Now</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <Link to="/bus-booking">
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View All Bus Routes</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BusSection;