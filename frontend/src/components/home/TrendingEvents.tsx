import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Star, TrendingUp, Clock, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Event } from '../../types';
import AnimatedCard from '../animations/AnimatedCard';
import FadeInView from '../animations/FadeInView';

const TrendingEvents: React.FC = () => {
  const [trendingEvents, setTrendingEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:1010/api/events/public/trending');
        if (response.ok) {
          const data = await response.json();
          const mapped: Event[] = (data || []).map((e: any) => ({
            id: String(e.id),
            title: e.title,
            description: e.description,
            category: (e.category || 'movies') as any,
            date: e.startTime || '',
            time: e.time || '',
            venue: e.venue,
            poster: e.poster || '/logo192.png',
            price: e.price || { regular: 0, vip: 0, premium: 0 },
            availableSeats: e.availableSeats || 0,
            totalSeats: e.totalSeats || 0,
            rating: e.rating,
            tags: e.tags || [],
            status: e.status || 'upcoming',
            trending: e.trending || false,
          }));
          setTrendingEvents(mapped);
        } else {
          console.error('Failed to fetch trending events');
        }
      } catch (error) {
        console.error('Error fetching trending events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingEvents();
  }, []);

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
      case 'movies': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'concerts': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'sports': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"
            />
            <p className="text-gray-600 dark:text-gray-400">Loading trending events...</p>
          </div>
        </div>
      </div>
    );
  }

  if (trendingEvents.length === 0) {
    return (
      <div className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <TrendingUp className="h-8 w-8 text-orange-500" />
              </motion.div>
              Trending Events
            </h2>
            <p className="text-gray-600 dark:text-gray-400">No trending events available at the moment.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">


        <FadeInView direction="up" className="text-center mb-12 md:mb-16 relative z-10">
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-6 md:mb-8"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="hidden sm:block"
            >
              <Flame className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-blue-400" />
            </motion.div>
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 text-center"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Trending Events
            </motion.h2>
            <motion.div
              animate={{ 
                rotate: [360, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="hidden sm:block"
            >
              <TrendingUp className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-purple-400" />
            </motion.div>
          </motion.div>
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            The hottest events that are 
            <span className="text-blue-600 font-bold">
              breaking the internet
            </span>
          </motion.p>
        </FadeInView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 relative z-10 responsive-grid">
          {trendingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                rotateY: 5
              }}
              whileTap={{ scale: 0.98 }}
              className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden group relative mobile-card card-hover"
            >
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 rounded-3xl blur-xl"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative">
                <img
                  src={event.poster}
                  alt={event.title}
                  className="w-full h-40 sm:h-44 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = '/logo192.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getCategoryColor(event.category)} backdrop-blur-sm`}>
                    {getCategoryIcon(event.category)} {event.category}
                  </span>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="flex items-center gap-1 bg-orange-500/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-semibold"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Flame className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </motion.div>
                    Trending
                  </motion.div>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                  <span className="text-xs sm:text-sm font-bold text-gray-900">{event.rating}</span>
                </div>
              </div>

              <div className="p-4 sm:p-6 md:p-8 relative z-10">
                <motion.h3 
                  className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 mb-2 md:mb-3 line-clamp-2 group-hover:text-purple-600 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {event.title}
                </motion.h3>
                <p className="text-gray-600 mb-4 md:mb-6 line-clamp-2 leading-relaxed text-sm sm:text-base">
                  {event.description}
                </p>

                <div className="space-y-1.5 md:space-y-2 mb-3 md:mb-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>
                      {new Date(event.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="line-clamp-1">{event.venue}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3 md:mb-4">
                  <div className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    From ${event.price.regular}
                  </div>
                  <Link
                    to={`/events/${event.id}`}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base w-full sm:w-auto text-center"
                  >
                    View Details
                  </Link>
                </div>

                <div className="mb-3 md:mb-4">
                  <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-1">
                    <span>Seats Available</span>
                    <span>{event.availableSeats} / {event.totalSeats}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                    <motion.div
                      className="bg-gradient-to-r from-green-400 to-blue-500 h-1.5 sm:h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(event.availableSeats / event.totalSeats) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>

                <div className="mt-3 md:mt-4 flex flex-wrap gap-1">
                  {event.tags.slice(0, 3).map((tag, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (index + 1) * 0.1 }}
                      className="px-2 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-700 text-xs rounded-full font-medium"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <FadeInView direction="up" delay={0.3} className="text-center mt-8 md:mt-12">
          <Link
            to="/events"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto text-sm sm:text-base"
          >
            <motion.div
              whileHover={{ rotate: 15 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
            </motion.div>
            View All Events
          </Link>
        </FadeInView>
      </div>
    </div>
  );
};

export default TrendingEvents;