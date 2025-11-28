import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, Clock, Star, Search, Filter, TrendingUp, Sparkles, ChevronRight, Flame, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Event } from '../types';
import FadeInView from '../components/animations/FadeInView';

const EventsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [dateFilter, setDateFilter] = useState<string | null>(null);

  const [events, setEvents] = useState<Event[]>([]);

  // Handle URL parameters
  useEffect(() => {
    const range = searchParams.get('range');
    if (range === 'week') {
      setDateFilter('week');
    }
  }, [searchParams]);

  useEffect(() => {
    (async () => {
      try {
        const url = selectedCategory && selectedCategory !== 'all'
          ? `http://localhost:8080/api/events/public?category=${selectedCategory.toUpperCase().slice(0, -selectedCategory.endsWith('s') ? 0 : 0)}`
          : 'http://localhost:8080/api/events/public';
        // Simpler: map UI categories to API params explicitly
        const categoryParam = selectedCategory === 'movies' ? 'MOVIE' : selectedCategory === 'concerts' ? 'CONCERT' : selectedCategory === 'sports' ? 'SPORT' : undefined;
        const endpoint = categoryParam ? `http://localhost:8080/api/events/public?category=${categoryParam}` : 'http://localhost:8080/api/events/public';
        const res = await fetch(endpoint);
        const data = await res.json();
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
          rating: e.rating,
          tags: e.tags || [],
          status: e.status || 'upcoming',
        }));
        setEvents(mapped);
      } catch (err) {
        console.error('Failed to load events', err);
      }
    })();
  }, [selectedCategory]);

  const categories = ['all', 'movies', 'concerts', 'sports'];
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'popularity'>('date');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    const id = setTimeout(() => setSearchTerm(searchInput), 300);
    return () => clearTimeout(id);
  }, [searchInput]);

  const filteredEvents = useMemo(() => events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === null || selectedCategory === 'all' || event.category === selectedCategory;
    const matchesTags = selectedTags.length === 0 || selectedTags.every(t => event.tags?.map(x => x.toLowerCase()).includes(t.toLowerCase()));
    
    // Date filter for 'This Week'
    let matchesDate = true;
    if (dateFilter === 'week') {
      const eventDate = new Date(event.date);
      const now = new Date();
      const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      matchesDate = eventDate >= now && eventDate <= weekFromNow;
    }
    
    return matchesSearch && matchesCategory && matchesTags && matchesDate;
  }), [events, searchTerm, selectedCategory, selectedTags, dateFilter]);

  const sortedEvents = useMemo(() => {
    const arr = [...filteredEvents];
    if (sortBy === 'date') {
      arr.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    } else if (sortBy === 'price') {
      arr.sort((a, b) => a.price.regular - b.price.regular);
    } else if (sortBy === 'popularity') {
      arr.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return arr;
  }, [filteredEvents, sortBy]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'movies': return '🎬';
      case 'concerts': return '🎶';
      case 'sports': return '🏟️';
      case 'theater': return '🎭';
      default: return '🎟️';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div 
        className="absolute top-20 right-10 w-64 h-64 rounded-full bg-purple-500 opacity-5 blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      />
      <motion.div 
        className="absolute bottom-40 left-10 w-80 h-80 rounded-full bg-blue-500 opacity-5 blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Page Header */}
        <FadeInView>
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium mb-6"
            >
              <Sparkles className="h-4 w-4" />
              Discover Amazing Events
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-blue-800 dark:from-white dark:via-purple-200 dark:to-blue-200 bg-clip-text text-transparent mb-6"
            >
              Upcoming Events
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Discover and book tickets for the hottest events in your area. From blockbuster movies to live concerts and thrilling sports events.
            </motion.p>
          </div>
        </FadeInView>

        {/* Search, Filter, Sort */}
        <FadeInView delay={0.3}>
          <div className="mb-12">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Search Bar */}
                <div className="relative flex-grow">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-12 pr-12 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-lg placeholder-gray-400"
                    placeholder="Search events, venues, artists..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    aria-label="Search events"
                  />
                  {searchInput && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onClick={() => { setSearchInput(''); setSearchTerm(''); }}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus-visible:ring-2 focus-visible:ring-purple-500 rounded-r-xl transition-colors"
                      aria-label="Clear search"
                    >
                      <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-sm font-bold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                        ×
                      </div>
                    </motion.button>
                  )}
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-3">
                  {categories.map((category, index) => (
                    <motion.button
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setSelectedCategory(category === 'all' ? null : category)}
                      className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                        (category === 'all' && selectedCategory === null) || category === selectedCategory
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 shadow-sm'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {category !== 'all' && <span className="text-lg">{getCategoryIcon(category)}</span>}
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </span>
                    </motion.button>
                  ))}
                </div>

                {/* Sort By */}
                <div className="flex items-center gap-3 min-w-fit">
                  <Filter className="h-5 w-5 text-gray-500" />
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'date' | 'price' | 'popularity')}
                    className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 cursor-pointer"
                  >
                    <option value="date">📅 Date</option>
                    <option value="price">💰 Price</option>
                    <option value="popularity">🔥 Popularity</option>
                  </select>
                </div>
              </div>

              {/* Tag filters (chips) */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="h-5 w-5 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Popular Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Action','Adventure','Superhero','Pop','Live','Basketball','NBA','Finals'].map((tag, index) => (
                    <motion.button
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 border-2 ${
                        selectedTags.includes(tag) 
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white border-transparent shadow-lg' 
                          : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                      }`}
                    >
                      {tag}
                    </motion.button>
                  ))}
                  <AnimatePresence>
                    {selectedTags.length > 0 && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setSelectedTags([])}
                        className="px-4 py-2 rounded-full text-sm font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-2 border-red-200 dark:border-red-800 hover:bg-red-200 dark:hover:bg-red-900/50 transition-all duration-300 transform hover:scale-105"
                      >
                        Clear tags ×
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </FadeInView>

        {/* Featured Events Section */}
        <FadeInView delay={0.4}>
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-purple-600 to-blue-600 rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  {dateFilter === 'week' ? 'This Week\'s Events' : 'Featured Events'}
                </h2>
                <Award className="h-6 w-6 text-yellow-500" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {sortedEvents.slice(0, 6).map((event, index) => (
                <motion.div
                  key={`featured-${event.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
                >
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
                      ⭐ FEATURED
                    </span>
                  </div>
                  
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.poster || '/logo192.png'}
                      alt={event.title}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        event.category === 'movies' ? 'bg-blue-500 text-white' :
                        event.category === 'concerts' ? 'bg-purple-500 text-white' :
                        event.category === 'sports' ? 'bg-green-500 text-white' :
                        'bg-gray-500 text-white'
                      }`}>
                        {getCategoryIcon(event.category)} {event.category.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {event.title}
                    </h3>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <Calendar className="h-4 w-4 text-purple-500" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <MapPin className="h-4 w-4 text-green-500" />
                        <span>{event.venue}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">From</p>
                        <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
                          ${event.price.regular}
                        </p>
                      </div>
                      <Link
                        to={`/event/${event.id}`}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeInView>
        
        {/* Trending Events Section */}
        <FadeInView delay={0.5}>
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-red-500 to-orange-500 rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Trending Events
                </h2>
                <Flame className="h-6 w-6 text-red-500" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sortedEvents.slice(6, 10).map((event, index) => (
                <motion.div
                  key={`trending-${event.id}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
                >
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold rounded-full">
                      🔥 TRENDING
                    </span>
                  </div>
                  
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={event.poster || '/logo192.png'}
                      alt={event.title}
                      className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {event.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 mb-3">
                      <Calendar className="h-3 w-3" />
                      <span>{event.date}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-red-600 dark:text-red-400">
                        ${event.price.regular}
                      </span>
                      <Link
                        to={`/event/${event.id}`}
                        className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeInView>
        
        {/* Browse by Category Section */}
        <FadeInView delay={0.6}>
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-blue-500 rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Browse by Category
              </h2>
              <Sparkles className="h-6 w-6 text-green-500" />
            </div>
            
            <div className="flex flex-wrap gap-4 mb-8">
              {['movies', 'concerts', 'sports'].map((category) => {
                const categoryEvents = events.filter(e => e.category === category);
                return (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      selectedCategory === category
                        ? category === 'movies' ? 'bg-blue-500 text-white shadow-lg'
                        : category === 'concerts' ? 'bg-purple-500 text-white shadow-lg'
                        : 'bg-green-500 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-lg">{getCategoryIcon(category)}</span>
                    <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                    <span className="text-sm opacity-75">({categoryEvents.length})</span>
                  </motion.button>
                );
              })}
            </div>
            
            <AnimatePresence mode="wait">
              {selectedCategory && (
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                  {events.filter(e => e.category === selectedCategory).slice(0, 8).map((event, index) => (
                    <motion.div
                      key={`category-${event.id}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <img
                          src={event.poster || '/logo192.png'}
                          alt={event.title}
                          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        
                        <div className="absolute top-3 right-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            selectedCategory === 'movies' ? 'bg-blue-500 text-white' :
                            selectedCategory === 'concerts' ? 'bg-purple-500 text-white' :
                            'bg-green-500 text-white'
                          }`}>
                            {getCategoryIcon(selectedCategory)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {event.title}
                        </h3>
                        
                        <div className="space-y-1 mb-3">
                          <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
                            <Calendar className="h-3 w-3" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
                            <MapPin className="h-3 w-3" />
                            <span className="truncate">{event.venue}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-purple-600 dark:text-purple-400">
                            ${event.price.regular}
                          </span>
                          <Link
                            to={`/event/${event.id}`}
                            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 text-sm font-medium transform hover:scale-105"
                          >
                            Book
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            
            {!selectedCategory && (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Select a category above to browse events by type
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  {['movies', 'concerts', 'sports'].map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                        category === 'movies' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50' :
                        category === 'concerts' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-900/50' :
                        'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/50'
                      }`}
                    >
                      <span className="text-lg mr-2">{getCategoryIcon(category)}</span>
                      Browse {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </FadeInView>


        {/* No Results */}
        <AnimatePresence>
          {filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-16"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 flex items-center justify-center"
              >
                <Search className="h-12 w-12 text-purple-500" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No events found</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">We couldn't find any events matching your criteria. Try adjusting your filters or search terms.</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchInput('');
                  setSearchTerm('');
                  setSelectedCategory(null);
                  setSelectedTags([]);
                  setDateFilter(null);
                }}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl focus-visible:ring-2 focus-visible:ring-purple-500 transform hover:scale-105"
              >
                Clear All Filters
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EventsPage;