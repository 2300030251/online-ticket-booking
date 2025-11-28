import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, Clock, ArrowRight, Zap, Award, Train } from 'lucide-react';

interface TrainRoute {
  id: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  trainName: string;
  trainType: string;
  price: number;
  badge?: string;
  popular?: boolean;
}

const TrainSection: React.FC = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });

  const popularRoutes: TrainRoute[] = [
    {
      id: '1',
      from: 'New York',
      to: 'Washington DC',
      departure: '08:30',
      arrival: '11:45',
      duration: '3h 15m',
      trainName: 'Acela Express',
      trainType: 'High-Speed',
      price: 150,
      badge: 'Fastest',
      popular: true
    },
    {
      id: '2',
      from: 'Chicago',
      to: 'Detroit',
      departure: '14:20',
      arrival: '19:30',
      duration: '5h 10m',
      trainName: 'Blue Water',
      trainType: 'Express',
      price: 89,
      badge: 'Popular'
    },
    {
      id: '3',
      from: 'Los Angeles',
      to: 'San Francisco',
      departure: '06:00',
      arrival: '17:30',
      duration: '11h 30m',
      trainName: 'Coast Starlight',
      trainType: 'Scenic',
      price: 120,
    },
    {
      id: '4',
      from: 'Boston',
      to: 'New York',
      departure: '16:55',
      arrival: '21:30',
      duration: '4h 35m',
      trainName: 'Northeast Regional',
      trainType: 'Regional',
      price: 95,
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#d4e9f0] via-[#d4e9f0] to-[#69949c] relative overflow-hidden">
      {/* Background Animation */}
      <motion.div
        className="absolute top-10 left-10 w-2 h-40 bg-gradient-to-b from-blue-400 to-transparent rounded-full opacity-20"
        animate={{
          scaleY: [1, 1.5, 1],
          x: [0, 100, 200, 300, 400],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-2 h-32 bg-gradient-to-b from-green-400 to-transparent rounded-full opacity-20"
        animate={{
          scaleY: [1, 1.3, 1],
          x: [0, -80, -160, -240],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
          delay: 2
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
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-green-600 to-teal-600 bg-clip-text text-transparent"
            whileHover={{ scale: 1.02 }}
          >
            Fast & Easy Train Booking
          </motion.h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Find and book train tickets quickly at the best prices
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
                placeholder="From"
                value={searchData.from}
                onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </motion.div>
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="To"
                value={searchData.to}
                onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </motion.div>
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={searchData.date}
                onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </motion.div>
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={searchData.passengers}
                onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value={1}>1 Passenger</option>
                <option value={2}>2 Passengers</option>
                <option value={3}>3 Passengers</option>
                <option value={4}>4 Passengers</option>
              </select>
            </motion.div>
            <Link to="/train-booking">
              <motion.button
                className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Search Trains
                <Train className="h-5 w-5" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Popular Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularRoutes.map((route, index) => (
            <motion.div
              key={route.id}
              className="group bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Header with Train Icon */}
              <div className="relative bg-gradient-to-r from-blue-500 to-green-500 p-6 text-white">
                <motion.div
                  className="absolute top-4 right-4 text-4xl opacity-20"
                  animate={{
                    x: [0, 10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  🚆
                </motion.div>

                {/* Badge */}
                {route.badge && (
                  <motion.div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg ${
                      route.popular ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                  >
                    {route.popular && <Award className="inline h-3 w-3 mr-1" />}
                    {route.badge}
                  </motion.div>
                )}

                {/* Route */}
                <div className="mt-8">
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <div className="text-lg font-bold">{route.from}</div>
                      <div className="text-sm opacity-80">{route.departure}</div>
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="flex items-center justify-center">
                        <div className="h-px bg-white/50 flex-1"></div>
                        <motion.div 
                          className="mx-2 bg-white/20 rounded-full p-2"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </motion.div>
                        <div className="h-px bg-white/50 flex-1"></div>
                      </div>
                      <div className="text-center text-xs opacity-80 mt-1">{route.duration}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold">{route.to}</div>
                      <div className="text-sm opacity-80">{route.arrival}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-bold text-lg mb-1 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {route.trainName}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-500 dark:text-gray-400">{route.trainType}</span>
                  </div>
                </div>

                {/* Timing Info */}
                <div className="flex items-center gap-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span>Departs {route.departure} • Arrives {route.arrival}</span>
                </div>

                {/* Price and Button */}
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      ${route.price}
                    </span>
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <Link to="/train-booking">
                    <motion.button
                      className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-green-500 to-teal-500 opacity-0 hover:opacity-100 transition-opacity duration-300"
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
          <Link to="/train-booking">
            <motion.button
              className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 mx-auto"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Routes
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

export default TrainSection;