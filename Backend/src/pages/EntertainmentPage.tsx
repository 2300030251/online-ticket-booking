import React, { useState, useEffect } from 'react';
import FeaturedEvents from '../components/home/FeaturedEvents';
import CategoryFilter from '../components/home/CategoryFilter';
import TrendingEvents from '../components/home/TrendingEvents';
import ScrollAnimation from '../components/ScrollAnimation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Zap, Music, Film, Trophy, Calendar, MapPin, Clock, Users, ArrowRight, Play, Heart, Share2 } from 'lucide-react';

const EntertainmentPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="w-20 h-20 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.h2
            className="text-2xl font-bold text-purple-600"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Loading Entertainment...
          </motion.h2>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden scroll-smooth">
      {/* Mouse Follower - Hidden on mobile */}
      <motion.div
        className="fixed w-4 h-4 bg-purple-500 rounded-full pointer-events-none z-50 hidden md:block"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Subtle Background - Responsive */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 right-5 md:top-20 md:right-20 w-48 h-48 md:w-96 md:h-96 rounded-full bg-purple-100/30 blur-3xl"
          animate={{
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-10 left-5 md:bottom-20 md:left-20 w-40 h-40 md:w-80 md:h-80 rounded-full bg-blue-100/30 blur-3xl"
          animate={{
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Hero Section - Mobile Responsive */}
      <motion.div
        className="relative z-10 pt-16 md:pt-20 pb-12 md:pb-16"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="flex items-center justify-center gap-2 sm:gap-4 mb-6 md:mb-8"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-purple-400" />
            </motion.div>
            <motion.h1
              className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black text-gray-900"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Entertainment
            </motion.h1>
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Zap className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-cyan-400" />
            </motion.div>
          </motion.div>
          
          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mb-8 md:mb-12 leading-relaxed px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover amazing 
            <span className="text-purple-600 font-bold">
              movies, concerts, and sports events
            </span>
            {' '}near you
          </motion.p>
          
          {/* Category Icons - Mobile Responsive */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-8 md:gap-12 mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { icon: Film, label: 'Movies', color: 'from-red-400 to-pink-400' },
              { icon: Music, label: 'Concerts', color: 'from-purple-400 to-indigo-400' },
              { icon: Trophy, label: 'Sports', color: 'from-green-400 to-emerald-400' }
            ].map((category, index) => (
              <motion.div
                key={category.label}
                className="relative group cursor-pointer"
                whileHover={{ scale: 1.2, y: -10 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              >
                <motion.div
                  className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center shadow-2xl group-hover:shadow-purple-500/50`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <category.icon className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-white" />
                </motion.div>
                <motion.p
                  className="text-gray-700 font-semibold mt-2 md:mt-3 text-base md:text-lg text-center"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                >
                  {category.label}
                </motion.p>
                
                {/* Glow Effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-30 blur-xl`}
                  whileHover={{ scale: 1.5 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Enhanced Featured Events */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <FeaturedEvents />
      </motion.div>
      
      {/* Enhanced Content Section - Mobile Responsive */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <CategoryFilter />
        </motion.div>
        
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <TrendingEvents />
        </motion.div>
        
        {/* Stats Section - Mobile Responsive */}
        <motion.div
          className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {[
            { number: '10K+', label: 'Events', icon: Calendar },
            { number: '500+', label: 'Venues', icon: MapPin },
            { number: '1M+', label: 'Happy Customers', icon: Users },
            { number: '24/7', label: 'Support', icon: Clock }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group"
              whileHover={{ scale: 1.1, y: -10 }}
              animate={{
                y: [0, -5, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5
              }}
            >
              <motion.div
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover:shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <stat.icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" />
              </motion.div>
              <motion.div
                className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-1 md:mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* CTA Section - Mobile Responsive */}
        <motion.div
          className="mt-16 md:mt-24 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 border border-gray-200 max-w-4xl mx-auto shadow-lg"
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <motion.h3
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Ready for your next 
              <span className="text-purple-600">
                adventure
              </span>
              ?
            </motion.h3>
            
            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 md:mb-8 px-4"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Book your tickets now and create unforgettable memories
            </motion.p>
            
            <motion.button
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 md:px-12 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-base sm:text-lg md:text-xl shadow-lg transition-colors duration-300 w-full sm:w-auto"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2 md:gap-3">
                <Play className="h-5 w-5 md:h-6 md:w-6" />
                Start Exploring
                <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default EntertainmentPage;