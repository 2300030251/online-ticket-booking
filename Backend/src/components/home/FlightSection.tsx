import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, Clock, ArrowRight, Plane, Award, Star } from 'lucide-react';

interface Flight {
  id: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  airline: string;
  airlineFlag: string;
  flightClass: string;
  price: number;
  badge?: string;
  popular?: boolean;
}

const FlightSection: React.FC = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departure: '',
    return: '',
    passengers: 1
  });

  const featuredFlights: Flight[] = [
    {
      id: '1',
      from: 'New York',
      to: 'London',
      departure: '14:30',
      arrival: '02:45+1',
      duration: '7h 15m',
      airline: 'British Airways',
      airlineFlag: '🇬🇧',
      flightClass: 'Economy',
      price: 599,
      badge: 'Popular Route',
      popular: true
    },
    {
      id: '2',
      from: 'Los Angeles',
      to: 'Tokyo',
      departure: '11:20',
      arrival: '15:30+1',
      duration: '11h 10m',
      airline: 'Japan Airlines',
      airlineFlag: '🇯🇵',
      flightClass: 'Business',
      price: 1299,
      badge: 'Fastest Flight'
    },
    {
      id: '3',
      from: 'Miami',
      to: 'Paris',
      departure: '22:15',
      arrival: '13:45+1',
      duration: '8h 30m',
      airline: 'Air France',
      airlineFlag: '🇫🇷',
      flightClass: 'Economy',
      price: 749,
    },
    {
      id: '4',
      from: 'Chicago',
      to: 'Dubai',
      departure: '16:40',
      arrival: '18:20+1',
      duration: '13h 40m',
      airline: 'Emirates',
      airlineFlag: '🇦🇪',
      flightClass: 'Premium',
      price: 899,
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-sky-50 via-white to-indigo-50 dark:from-gray-900 dark:via-sky-900/10 dark:to-indigo-900/10 relative overflow-hidden">
      {/* Enhanced Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Gradient Orbs */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 rounded-full bg-gradient-to-r from-sky-300/20 to-blue-400/20 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 30, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-gradient-to-r from-indigo-300/20 to-purple-400/20 blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            x: [0, 60, 0],
            y: [0, -40, 0],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5
          }}
        />
        
        {/* Flying Elements */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute text-${i % 2 === 0 ? '4xl' : '2xl'} opacity-${i % 3 === 0 ? '20' : '10'}`}
            style={{
              top: `${20 + i * 15}%`,
              left: `-10%`
            }}
            animate={{
              x: ['0vw', '110vw'],
              y: [0, -20, 10, -15, 0],
              rotate: [0, 10, -5, 15, 0],
              scale: [1, 1.2, 0.9, 1.1, 1]
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2
            }}
          >
            {i % 3 === 0 ? '✈️' : i % 3 === 1 ? '☁️' : '🛫'}
          </motion.div>
        ))}
        
        {/* Floating Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-sky-400/30 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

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
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent"
            whileHover={{ scale: 1.02 }}
          >
            Fly Anywhere with Ease
          </motion.h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Search and book flights quickly at the best prices worldwide
          </p>
        </motion.div>

        {/* Enhanced Quick Search */}
        <motion.div
          className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl mb-16 max-w-5xl mx-auto border border-white/20 dark:border-gray-700/20"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
          viewport={{ once: true }}
          whileHover={{ y: -8, scale: 1.02 }}
        >
          {/* Animated Border */}
          <motion.div
            className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
            animate={{
              background: [
                "linear-gradient(0deg, #0ea5e9, #3b82f6, #6366f1)",
                "linear-gradient(90deg, #0ea5e9, #3b82f6, #6366f1)",
                "linear-gradient(180deg, #0ea5e9, #3b82f6, #6366f1)",
                "linear-gradient(270deg, #0ea5e9, #3b82f6, #6366f1)",
                "linear-gradient(360deg, #0ea5e9, #3b82f6, #6366f1)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <motion.div 
              className="relative group" 
              whileHover={{ scale: 1.03, y: -2 }}
              whileFocus={{ scale: 1.03 }}
            >
              <motion.div
                className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-hover:text-sky-500 transition-colors"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <MapPin className="h-5 w-5" />
              </motion.div>
              <input
                type="text"
                placeholder="From"
                value={searchData.from}
                onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 bg-white/80 dark:bg-gray-700/80 text-gray-900 dark:text-white backdrop-blur-sm transition-all duration-300 hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg"
              />
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                layoutId="input-glow"
              />
            </motion.div>
            <motion.div 
              className="relative group" 
              whileHover={{ scale: 1.03, y: -2 }}
            >
              <motion.div
                className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-hover:text-sky-500 transition-colors"
                whileHover={{ scale: 1.2, rotate: -10 }}
              >
                <MapPin className="h-5 w-5" />
              </motion.div>
              <input
                type="text"
                placeholder="To"
                value={searchData.to}
                onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 bg-white/80 dark:bg-gray-700/80 text-gray-900 dark:text-white backdrop-blur-sm transition-all duration-300 hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg"
              />
            </motion.div>
            <motion.div 
              className="relative group" 
              whileHover={{ scale: 1.03, y: -2 }}
            >
              <motion.div
                className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-hover:text-sky-500 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Calendar className="h-5 w-5" />
              </motion.div>
              <input
                type="date"
                value={searchData.departure}
                onChange={(e) => setSearchData({...searchData, departure: e.target.value})}
                className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 bg-white/80 dark:bg-gray-700/80 text-gray-900 dark:text-white backdrop-blur-sm transition-all duration-300 hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg"
              />
            </motion.div>
            <motion.div 
              className="relative group" 
              whileHover={{ scale: 1.03, y: -2 }}
            >
              <motion.div
                className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-hover:text-sky-500 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Calendar className="h-5 w-5" />
              </motion.div>
              <input
                type="date"
                value={searchData.return}
                onChange={(e) => setSearchData({...searchData, return: e.target.value})}
                className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 bg-white/80 dark:bg-gray-700/80 text-gray-900 dark:text-white backdrop-blur-sm transition-all duration-300 hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg"
              />
            </motion.div>
            <motion.div 
              className="relative group" 
              whileHover={{ scale: 1.03, y: -2 }}
            >
              <motion.div
                className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-hover:text-sky-500 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Users className="h-5 w-5" />
              </motion.div>
              <select
                value={searchData.passengers}
                onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
                className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 bg-white/80 dark:bg-gray-700/80 text-gray-900 dark:text-white backdrop-blur-sm transition-all duration-300 hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg"
              >
                <option value={1}>1 Passenger</option>
                <option value={2}>2 Passengers</option>
                <option value={3}>3 Passengers</option>
                <option value={4}>4 Passengers</option>
              </select>
            </motion.div>
            <Link to="/flight-booking">
              <motion.button
                className="relative w-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 text-white py-4 px-6 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden group"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 10px 30px rgba(14, 165, 233, 0.3)",
                    "0 15px 40px rgba(59, 130, 246, 0.4)",
                    "0 10px 30px rgba(99, 102, 241, 0.3)",
                    "0 10px 30px rgba(14, 165, 233, 0.3)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <span className="relative z-10">Search Flights</span>
                <motion.div
                  className="relative z-10"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Plane className="h-5 w-5" />
                </motion.div>
                
                {/* Ripple Effect */}
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-2xl scale-0"
                  whileTap={{
                    scale: [0, 1, 0],
                    transition: { duration: 0.6 }
                  }}
                />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Featured Flights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredFlights.map((flight, index) => (
            <motion.div
              key={flight.id}
              className="group bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Enhanced Header with Airline */}
              <div className="relative bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 p-6 text-white overflow-hidden">
                {/* Animated Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"]
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{
                    backgroundImage: "url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
                    backgroundSize: "60px 60px"
                  }}
                />
                <motion.div
                  className="absolute top-4 right-4 text-5xl opacity-30"
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                >
                  ✈️
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div
                  className="absolute top-2 left-1/4 text-2xl opacity-20"
                  animate={{
                    y: [0, -8, 0],
                    x: [0, 5, 0],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                >
                  ☁️
                </motion.div>

                {/* Badge */}
                {flight.badge && (
                  <motion.div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg ${
                      flight.popular ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                  >
                    {flight.popular && <Award className="inline h-3 w-3 mr-1" />}
                    {flight.badge}
                  </motion.div>
                )}

                {/* Airline Info */}
                <div className="mt-8 mb-4">
                  <div className="flex items-center gap-4 mb-3">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.3, rotate: 15 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <motion.span 
                        className="text-4xl block"
                        animate={{
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.2
                        }}
                      >
                        {flight.airlineFlag}
                      </motion.span>
                      <motion.div
                        className="absolute inset-0 bg-white/20 rounded-full scale-0"
                        whileHover={{
                          scale: [0, 1.5, 0],
                          transition: { duration: 0.6 }
                        }}
                      />
                    </motion.div>
                    <div>
                      <motion.div 
                        className="font-bold text-xl mb-1"
                        whileHover={{ scale: 1.05 }}
                      >
                        {flight.airline}
                      </motion.div>
                      <motion.div 
                        className="text-sm opacity-90 bg-white/20 px-2 py-1 rounded-full inline-block"
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
                      >
                        {flight.flightClass}
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Route */}
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-lg font-bold">{flight.from}</div>
                    <div className="text-sm opacity-80">{flight.departure}</div>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="flex items-center justify-center">
                      <div className="h-px bg-white/50 flex-1"></div>
                      <motion.div 
                        className="mx-2 bg-white/30 rounded-full p-3 relative overflow-hidden"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        whileHover={{ scale: 1.2 }}
                      >
                        <Plane className="h-5 w-5" />
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{
                            x: ["-100%", "100%"]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                      </motion.div>
                      <div className="h-px bg-white/50 flex-1"></div>
                    </div>
                    <div className="text-center text-xs opacity-80 mt-1">{flight.duration}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">{flight.to}</div>
                    <div className="text-sm opacity-80">{flight.arrival}</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Flight Details */}
                <div className="flex items-center gap-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span>Departs {flight.departure} • Duration {flight.duration}</span>
                </div>

                {/* Class Info */}
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-4 w-4 text-sky-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{flight.flightClass} Class</span>
                </div>

                {/* Price and Button */}
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                      ${flight.price}
                    </span>
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <Link to="/flight-booking">
                    <motion.button
                      className="relative bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 text-white px-8 py-3 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      animate={{
                        boxShadow: [
                          "0 8px 25px rgba(14, 165, 233, 0.3)",
                          "0 12px 35px rgba(59, 130, 246, 0.4)",
                          "0 8px 25px rgba(99, 102, 241, 0.3)",
                          "0 8px 25px rgba(14, 165, 233, 0.3)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {/* Animated Gradient Background */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        animate={{
                          background: [
                            "linear-gradient(45deg, #8b5cf6, #ec4899, #ef4444)",
                            "linear-gradient(135deg, #8b5cf6, #ec4899, #ef4444)",
                            "linear-gradient(225deg, #8b5cf6, #ec4899, #ef4444)",
                            "linear-gradient(315deg, #8b5cf6, #ec4899, #ef4444)"
                          ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                      
                      {/* Shine Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                        animate={{
                          x: ["-100%", "200%"]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 2
                        }}
                      />
                      
                      <span className="relative z-10 flex items-center gap-2">
                        Book Now
                        <motion.div
                          animate={{ x: [0, 3, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </motion.div>
                      </span>
                      
                      {/* Multiple Ripple Effects */}
                      <motion.div
                        className="absolute inset-0 bg-white/20 rounded-2xl scale-0"
                        whileTap={{
                          scale: [0, 1.2, 0],
                          transition: { duration: 0.6 }
                        }}
                      />
                      <motion.div
                        className="absolute inset-0 bg-white/10 rounded-2xl scale-0"
                        whileTap={{
                          scale: [0, 1.5, 0],
                          transition: { duration: 0.8, delay: 0.1 }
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
          <Link to="/flight-booking">
            <motion.button
              className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 mx-auto"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Flights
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

export default FlightSection;