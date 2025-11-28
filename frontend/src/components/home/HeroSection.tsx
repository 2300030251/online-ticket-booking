import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, MapPin, Users, ArrowRight, ChevronDown, Sparkles, Plane, Train, Hotel, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  const [searchData, setSearchData] = useState({
    location: '',
    date: '',
    guests: '1'
  });

  const scrollToServices = () => {
    const servicesSection = document.querySelector('#services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e3c72] via-[#2a5298] to-[#4facfe] overflow-hidden">
      {/* Modern Background Animation */}
      <div className="absolute inset-0">
        {/* Animated Gradient Blobs */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-violet-500/30 to-pink-500/30 rounded-full filter blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-teal-400/25 to-blue-500/25 rounded-full filter blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -25, 0],
            y: [0, 25, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />

        
        {/* Floating Travel Icons */}
        <motion.div
          className="absolute top-1/4 left-1/4 text-white/15"
          animate={{
            y: [0, -20, 0],
            x: [0, 15, 0],
            rotate: [0, 10, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Plane className="w-16 h-16" />
        </motion.div>
        
        <motion.div
          className="absolute top-1/3 right-1/3 text-white/12"
          animate={{
            y: [0, 25, 0],
            x: [0, -10, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          <Train className="w-20 h-20" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/3 left-1/5 text-white/15"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          <Hotel className="w-14 h-14" />
        </motion.div>
        
        <motion.div
          className="absolute top-2/3 right-1/4 text-white/12"
          animate={{
            rotate: [0, 15, 0],
            scale: [0.8, 1.1, 0.8]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          <Ticket className="w-12 h-12" />
        </motion.div>
        
        {/* Subtle Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              top: `${30 + i * 12}%`,
              left: `${15 + i * 15}%`
            }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 1
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-2 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Sparkles className="h-6 w-6 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">All-in-One Booking Platform</span>
              <Sparkles className="h-6 w-6 text-yellow-400" />
            </motion.div>
            
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Book Tickets, Hotels,
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Trains & Flights
              </span>
              <span className="block text-3xl md:text-4xl lg:text-5xl mt-2 bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
                in One Place
              </span>
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Movies, Concerts, Sports, Hotels, Trains, and Flights – All in One Platform
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                onClick={scrollToServices}
                className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl overflow-hidden group min-w-[200px]"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <span className="relative z-10 flex items-center gap-2">
                  Explore Services
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.div>
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-2xl scale-0"
                  whileTap={{
                    scale: [0, 1, 0],
                    transition: { duration: 0.6 }
                  }}
                />
              </motion.button>
              
              <Link to="/entertainment">
                <motion.button
                  className="relative border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm min-w-[200px] group"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="flex items-center gap-2">
                    Book Now
                    <motion.div
                      className="group-hover:rotate-45 transition-transform duration-300"
                    >
                      <Ticket className="h-5 w-5" />
                    </motion.div>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300"
                  />
                </motion.button>
              </Link>
            </motion.div>
          </div>

          {/* Visual Area */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            {/* Glassmorphism Booking Card */}
            <motion.div
              className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl"
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-xl font-semibold text-white mb-4 text-center">Quick Booking</h3>
              <div className="space-y-4">
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                >
                  <MapPin className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                  <input
                    type="text"
                    placeholder="Where do you want to go?"
                    value={searchData.location}
                    onChange={(e) => setSearchData({...searchData, location: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all duration-300 hover:bg-white/30"
                  />
                </motion.div>
                
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                >
                  <Calendar className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                  <input
                    type="date"
                    value={searchData.date}
                    onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white focus:outline-none focus:ring-4 focus:ring-purple-500/30 focus:border-purple-400 transition-all duration-300 hover:bg-white/30"
                  />
                </motion.div>
                
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                >
                  <Users className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-hover:text-pink-400 transition-colors" />
                  <select 
                    value={searchData.guests}
                    onChange={(e) => setSearchData({...searchData, guests: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white focus:outline-none focus:ring-4 focus:ring-pink-500/30 focus:border-pink-400 transition-all duration-300 hover:bg-white/30"
                  >
                    <option value="1" className="bg-gray-800">1 Person</option>
                    <option value="2" className="bg-gray-800">2 People</option>
                    <option value="3" className="bg-gray-800">3+ People</option>
                  </select>
                </motion.div>
                
                <motion.button
                  className="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-violet-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Search className="h-5 w-5" />
                  Search & Book
                </motion.button>
              </div>
              
              {/* Service Icons */}
              <div className="grid grid-cols-4 gap-3 mt-6">
                {[
                  { icon: Plane, label: 'Flights', color: 'text-blue-300' },
                  { icon: Train, label: 'Trains', color: 'text-teal-300' },
                  { icon: Hotel, label: 'Hotels', color: 'text-violet-300' },
                  { icon: Ticket, label: 'Events', color: 'text-pink-300' }
                ].map((service, index) => (
                  <motion.div
                    key={service.label}
                    className="text-center group cursor-pointer"
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className={`${service.color} mb-1 mx-auto w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 group-hover:bg-white/20 transition-all duration-200`}>
                      <service.icon className="h-5 w-5" />
                    </div>
                    <span className="text-white/70 text-xs font-medium">{service.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={scrollToServices}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.2 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/60 text-sm font-medium">Scroll to explore</span>
          <motion.div
            className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center relative overflow-hidden"
            whileHover={{ borderColor: "rgba(255,255,255,0.8)" }}
          >
            <motion.div
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
              animate={{
                y: [0, 16, 0],
                opacity: [1, 0, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
          <ChevronDown className="h-4 w-4 text-white/60 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;