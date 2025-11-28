import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Event } from '../../types';

const FeaturedEvents: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:1010/api/events/public/featured');
        if (response.ok) {
          const data = await response.json();
          const mapped: Event[] = (data || []).map((e: any) => ({
            id: String(e.id),
            title: e.title,
            description: e.description,
            category: ((e.category || 'movies').toLowerCase()) as any,
            date: e.startTime || '',
            time: e.time || '',
            venue: e.venue,
            poster: e.poster || '/logo192.png',
            price: e.price || { regular: 0, vip: 0, premium: 0 },
            availableSeats: e.availableSeats || 0,
            totalSeats: e.totalSeats || 0,
            rating: e.rating || 4.5,
            tags: e.tags || [],
            status: e.status || 'upcoming',
            featured: e.featured || false,
          }));
          
          if (mapped.length === 0) {
            // Fallback to trending events if no featured events
            const trendingResponse = await fetch('http://localhost:1010/api/events/public/trending');
            if (trendingResponse.ok) {
              const trendingData = await trendingResponse.json();
              const trendingMapped: Event[] = (trendingData || []).slice(0, 3).map((e: any) => ({
                id: String(e.id),
                title: e.title,
                description: e.description,
                category: ((e.category || 'movies').toLowerCase()) as any,
                date: e.startTime || '',
                time: e.time || '',
                venue: e.venue,
                poster: e.poster || '/logo192.png',
                price: e.price || { regular: 0, vip: 0, premium: 0 },
                availableSeats: e.availableSeats || 0,
                totalSeats: e.totalSeats || 0,
                rating: e.rating || 4.5,
                tags: e.tags || [],
                status: e.status || 'upcoming',
                featured: e.featured || false,
              }));
              setEvents(trendingMapped);
              setIsFallback(true);
            } else {
              setEvents([]);
            }
          } else {
            setEvents(mapped);
            setIsFallback(false);
          }
        } else {
          console.error('Failed to fetch featured events:', response.status, response.statusText);
          setEvents([]);
        }
      } catch (error) {
        console.error('Error fetching featured events:', error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    if (events.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % events.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [events.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + events.length) % events.length);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'movies': return '🎬';
      case 'concerts': return '🎶';
      case 'sports': return '🏟️';
      default: return '🎭';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'movies': return 'bg-blue-100 text-blue-800';
      case 'concerts': return 'bg-purple-100 text-purple-800';
      case 'sports': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading featured events...</p>
          </div>
        </div>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-5xl mb-4">🎭</div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No featured events yet</h2>
            <p className="text-gray-600 dark:text-gray-400">Featured events will appear here when available.</p>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-[#d4e9f0] via-[#d4e9f0] to-[#69949c] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">


        <motion.div
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          className="text-center mb-12 md:mb-16 relative z-10"
        >
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-6 md:mb-8"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="hidden sm:block"
            >
              <Star className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-purple-400" />
            </motion.div>
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black text-gray-900 text-center"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              {isFallback ? 'Trending Events' : 'Featured Events'}
            </motion.h2>
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="hidden sm:block"
            >
              <Star className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-blue-400" />
            </motion.div>
          </motion.div>
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isFallback 
              ? 'Check out these trending events happening around you. From concerts to sports, we have something for '
              : 'Discover the most exciting featured events happening around you. From concerts to sports, we have something for '
            }
            <span className="text-purple-600 font-bold">
              everyone
            </span>
            .
          </motion.p>
        </motion.div>

        <div className="relative z-10">
          <motion.div
            key={currentSlide}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border border-gray-200 mobile-card card-hover"
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 hover:opacity-100 rounded-3xl blur-xl"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px]">
              <motion.img
                src={events[currentSlide]?.poster}
                alt={events[currentSlide]?.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                onError={(e) => {
                  e.currentTarget.src = '/logo192.png';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Animated Particles on Image */}
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400/50 rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [0.5, 1.2, 0.5]
                  }}
                  transition={{
                    duration: 4 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}
              
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6 lg:p-8 text-white">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={contentVariants}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.span 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-2xl text-lg font-bold shadow-2xl"
                      animate={{
                        scale: [1, 1.05, 1],
                        boxShadow: [
                          "0 0 20px rgba(245, 158, 11, 0.5)",
                          "0 0 30px rgba(245, 158, 11, 0.8)",
                          "0 0 20px rgba(245, 158, 11, 0.5)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {getCategoryIcon(events[currentSlide]?.category)} {events[currentSlide]?.category}
                    </motion.span>
                    <motion.div 
                      className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl"
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                      <span className="text-lg font-bold">{events[currentSlide]?.rating}</span>
                    </motion.div>
                  </div>
                  
                  <motion.h3 
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black mb-3 md:mb-4 lg:mb-6 bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {events[currentSlide]?.title}
                  </motion.h3>
                  
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg mb-3 md:mb-4 lg:mb-6 max-w-2xl opacity-90 line-clamp-2 md:line-clamp-3">
                    {events[currentSlide]?.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 mb-4 md:mb-6 lg:mb-8 text-xs sm:text-sm md:text-base lg:text-lg">
                    <motion.div 
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-2 sm:px-3 md:px-4 py-2 md:py-3 rounded-xl md:rounded-2xl"
                      whileHover={{ scale: 1.05, x: 5 }}
                    >
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                        <Calendar className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-white" />
                      </div>
                      <span className="font-bold text-white text-xs sm:text-sm md:text-base">
                        {new Date(events[currentSlide]?.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-2 sm:px-3 md:px-4 py-2 md:py-3 rounded-xl md:rounded-2xl"
                      whileHover={{ scale: 1.05, x: 5 }}
                    >
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-white" />
                      </div>
                      <span className="font-bold text-white text-xs sm:text-sm md:text-base">{events[currentSlide]?.time}</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-2 sm:px-3 md:px-4 py-2 md:py-3 rounded-xl md:rounded-2xl"
                      whileHover={{ scale: 1.05, x: 5 }}
                    >
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                        <MapPin className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-white" />
                      </div>
                      <span className="font-bold text-white line-clamp-1 text-xs sm:text-sm md:text-base">{events[currentSlide]?.venue}</span>
                    </motion.div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4 md:gap-6">
                    <motion.div 
                      className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      From ${events[currentSlide]?.price?.regular}
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        to={`/events/${events[currentSlide]?.id}`}
                        className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-sm sm:text-base md:text-lg lg:text-xl transition-all duration-300 shadow-2xl hover:shadow-red-500/25 relative overflow-hidden group w-full sm:w-auto text-center"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100"
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative z-10">Book Now</span>
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {events.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full transition-all duration-200 z-20"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full transition-all duration-200 z-20"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
              </button>
            </>
          )}

          {events.length > 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex justify-center mt-6 md:mt-8 gap-2 md:gap-3"
            >
              {events.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentSlide
                      ? 'w-8 h-3 sm:w-10 sm:h-3 md:w-12 md:h-4 bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg'
                      : 'w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 bg-white/40 hover:bg-white/60 backdrop-blur-xl border border-white/30'
                  }`}
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeaturedEvents;