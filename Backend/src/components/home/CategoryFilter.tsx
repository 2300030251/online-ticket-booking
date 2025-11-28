import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Film, Music, Trophy, Sparkles, ArrowRight, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const CategoryFilter: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const navigate = useNavigate();

  const categories = [
    {
      id: 'all',
      name: 'All Events',
      icon: '🎭',
      description: 'Discover all events',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500',
      count: 500
    },
    {
      id: 'movies',
      name: 'Movies',
      icon: '🎬',
      description: 'Latest blockbusters',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-500',
      count: 180
    },
    {
      id: 'concerts',
      name: 'Concerts',
      icon: '🎶',
      description: 'Live music events',
      color: 'bg-gradient-to-br from-purple-500 to-indigo-500',
      count: 200
    },
    {
      id: 'sports',
      name: 'Sports',
      icon: '🏟️',
      description: 'Sports events',
      color: 'bg-gradient-to-br from-green-500 to-emerald-500',
      count: 120
    }
  ];

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    
    // Navigate to the appropriate page based on category
    if (categoryId === 'movies') {
      navigate('/movies');
    } else if (categoryId === 'concerts') {
      navigate('/concerts');
    } else if (categoryId === 'sports') {
      navigate('/sports');
    } else {
      navigate('/event');
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Background Effects - Reduced for mobile */}
        <div className="absolute inset-0 hidden md:block">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400/20 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`
              }}
              animate={{
                y: [0, -60, 0],
                opacity: [0, 0.5, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 6 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3
              }}
            />
          ))}
        </div>

        {/* Enhanced Section Header - Mobile Responsive */}
        <motion.div 
          className="text-center mb-12 md:mb-16 lg:mb-20 relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-6 md:mb-8"
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="hidden sm:block"
            >
              <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-purple-400" />
            </motion.div>
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 text-center"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Browse by Category
            </motion.h2>
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="hidden sm:block"
            >
              <Zap className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-blue-400" />
            </motion.div>
          </motion.div>
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Find events that match your 
            <span className="text-purple-600 font-bold">
              unique interests
            </span>
            . From blockbuster movies to live concerts and thrilling sports events.
          </motion.p>
        </motion.div>

        {/* Enhanced Category Grid - Mobile Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 relative z-10 responsive-grid">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                rotateY: 10
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCategoryClick(category.id)}
              className={`relative overflow-hidden rounded-3xl cursor-pointer shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 group ${
                selectedCategory === category.id ? 'ring-4 ring-purple-400 ring-opacity-60' : ''
              }`}
            >
              {/* Enhanced Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 rounded-3xl blur-xl"
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
              />
              {/* Enhanced Background Gradient - Mobile Responsive */}
              <div className={`${category.color} h-48 sm:h-56 md:h-64 relative overflow-hidden`}>
                {/* Animated Grid Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                </div>
                
                {/* Floating Particles - Reduced for mobile */}
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 md:w-2 md:h-2 bg-white/30 rounded-full hidden sm:block"
                    style={{
                      top: `${20 + Math.random() * 60}%`,
                      left: `${20 + Math.random() * 60}%`
                    }}
                    animate={{
                      y: [0, -15, 0],
                      opacity: [0.2, 0.8, 0.2],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2
                    }}
                  />
                ))}
                
                {/* Enhanced Floating Icon - Mobile Responsive */}
                <motion.div 
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 text-4xl sm:text-6xl md:text-8xl opacity-20"
                  animate={{
                    y: [0, -5, 0],
                    rotate: [0, 3, -3, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {category.icon}
                </motion.div>
                
                {/* Enhanced Content - Mobile Responsive */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8 text-white">
                  <motion.div 
                    className="flex items-center justify-between mb-4"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.h3 
                      className="text-xl sm:text-2xl md:text-3xl font-black group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-200 group-hover:bg-clip-text transition-all duration-300"
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {category.name}
                    </motion.h3>
                    <motion.div 
                      className="text-2xl sm:text-3xl md:text-4xl"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      {category.icon}
                    </motion.div>
                  </motion.div>
                  <motion.p 
                    className="text-white/90 mb-3 md:mb-4 text-sm sm:text-base md:text-lg font-medium"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {category.description}
                  </motion.p>
                  <div className="flex items-center justify-between">
                    <motion.span 
                      className="text-lg sm:text-xl md:text-2xl font-black bg-white/20 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl md:rounded-2xl"
                      whileHover={{ scale: 1.1 }}
                    >
                      {category.count} Events
                    </motion.span>
                    <motion.div 
                      className="bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl p-2 sm:p-2.5 md:p-3 group-hover:bg-white/30 transition-all duration-300"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      {category.id === 'movies' && <Film className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />}
                      {category.id === 'concerts' && <Music className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />}
                      {category.id === 'sports' && <Trophy className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />}
                      {category.id === 'all' && <Star className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />}
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Enhanced Hover Overlay */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"
                whileHover={{ scale: 1.05 }}
              />
            </motion.div>
          ))}
        </div>

        {/* Enhanced Quick Stats - Mobile Responsive */}
        <motion.div 
          className="mt-16 md:mt-20 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { number: '500+', label: 'Total Events', color: 'from-blue-400 to-cyan-400' },
            { number: '50K+', label: 'Tickets Sold', color: 'from-purple-400 to-pink-400' },
            { number: '4.9', label: 'Average Rating', color: 'from-green-400 to-emerald-400' },
            { number: '24/7', label: 'Support', color: 'from-orange-400 to-red-400' }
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
                className={`text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 md:mb-3`}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600 font-semibold text-sm sm:text-base md:text-lg">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced CTA Section - Mobile Responsive */}
        <motion.div 
          className="mt-16 md:mt-20 lg:mt-24 text-center relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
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
              Can't find what you're 
              <span className="text-purple-600">
                looking for
              </span>
              ?
            </motion.h3>
            <motion.p 
              className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 md:mb-8 px-4"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Browse our complete collection of events and discover something amazing!
            </motion.p>
            <motion.button
              onClick={() => navigate('/events')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 sm:px-8 md:px-12 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-base sm:text-lg md:text-xl shadow-2xl hover:shadow-purple-500/25 relative overflow-hidden group w-full sm:w-auto"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2 md:gap-3">
                <Sparkles className="h-5 w-5 md:h-6 md:w-6" />
                View All Events
                <motion.div
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
                </motion.div>
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CategoryFilter;