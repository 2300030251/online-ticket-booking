import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, MapPin, Users, ArrowRight, ChevronDown, Sparkles, Plane, Train, Hotel, Ticket, CreditCard, Clock, Star as StarIcon, Zap, Globe, Shield, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const EnhancedHeroSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    returnDate: '',
    passengers: '1',
    class: 'economy'
  });
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  // Background images array - Online Ticket Booking themed
  const backgroundImages = [
  'https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW92aWUlMjB0aGVhdGVyfGVufDB8fDB8fHww', // Movie theater screen
  'https://images.unsplash.com/photo-1578850141295-7fb35c301da6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Q29uY2VydCUyMHN0YWdlfGVufDB8fDB8fHww', // Concert stage
  'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RhZGl1bXxlbnwwfHwwfHx8MA%3D%3D', // Sports stadium
  'https://images.unsplash.com/photo-1505832018823-50331d70d237?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFRyYWlufGVufDB8fDB8fHww',
  'https://images.unsplash.com/photo-1515165562839-978bbcf18277?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFRyYWlufGVufDB8fDB8fHww', // Train interior
  'https://images.unsplash.com/photo-1568696331348-b166dcf47057?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZsaWdodHxlbnwwfHwwfHx8MA%3D%3D',
  'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZsaWdodHxlbnwwfHwwfHx8MA%3D%3D', // Airplane cabin
  'https://images.unsplash.com/photo-1621293954908-907159247fc8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SG90ZWwlMjBsb2JieXxlbnwwfHwwfHx8MA%3D%3D',
  'https://plus.unsplash.com/premium_photo-1661907977530-eb64ddbfb88a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8SG90ZWwlMjBsb2JieXxlbnwwfHwwfHx8MA%3D%3D', // Hotel lobby
  'https://media.istockphoto.com/id/1154164634/photo/white-bus-traveling-on-the-asphalt-road-around-line-of-trees-in-rural-landscape-at-sunset.jpg?s=612x612&w=0&k=20&c=e7W4o2ajRuKWIFkrO7Imkg_azl79fOi3sJ7eacDEUNQ=', // Bus travel
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bXVzaWMlMjBmZXN0aXZhbHxlbnwwfHwwfHx8MA%3D%3D', // Music festival
  'https://images.unsplash.com/photo-1613210434051-4b00d62d03fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFRoZWF0ZXIlMjBzdGFnZXxlbnwwfHwwfHx8MA%3D%3D', // Theater stage
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bmF0dXJlfGVufDB8fDB8fHww'  // Scenic holiday/travel
];

  const texts = [
    'Book Movies 🎬',
    'Reserve Concerts 🎶',
    'Grab Sports Tickets 🏟️',
    'Find Hotels 🏨',
    'Book Flights ✈️',
    'Reserve Trains 🚆',
    'Plan Holidays 🏖️'
  ];

  // Typewriter effect
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      const current = texts[currentIndex];
      
      if (isDeleting) {
        setCurrentText(current.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        setCurrentText(current.substring(0, currentText.length + 1));
        if (currentText === current) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }
    }, isDeleting ? 70 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex, texts]);

  // Background image slider
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 6000); // Change every 6 seconds for smoother experience

    return () => clearInterval(interval);
  }, [backgroundImages.length]);
  const [pnrData, setPnrData] = useState({
    pnr: '',
    type: 'train'
  });
  const [trainData, setTrainData] = useState({
    number: '',
    status: null as any,
    loading: false
  });

  const mockTrainData: any = {
    '12345': {
      trainNumber: '12345',
      trainName: 'Rajdhani Express',
      status: 'running',
      currentStation: 'New Delhi',
      nextStation: 'Kanpur Central',
      delay: 15,
      platform: '12',
      speed: 110
    },
    '54321': {
      trainNumber: '54321',
      trainName: 'Shatabdi Express',
      status: 'on-time',
      currentStation: 'Mumbai Central',
      nextStation: 'Pune Junction',
      delay: 0,
      platform: '8',
      speed: 95
    },
    'rajdhani': {
      trainNumber: '12345',
      trainName: 'Rajdhani Express',
      status: 'running',
      currentStation: 'New Delhi',
      nextStation: 'Kanpur Central',
      delay: 15,
      platform: '12',
      speed: 110
    },
    'shatabdi': {
      trainNumber: '54321',
      trainName: 'Shatabdi Express',
      status: 'on-time',
      currentStation: 'Mumbai Central',
      nextStation: 'Pune Junction',
      delay: 0,
      platform: '8',
      speed: 95
    }
  };

  const handleTrainSearch = () => {
    if (!trainData.number) return;
    setTrainData(prev => ({ ...prev, loading: true }));
    
    setTimeout(() => {
      const searchKey = trainData.number.toLowerCase();
      const status = mockTrainData[trainData.number] || mockTrainData[searchKey] || null;
      setTrainData(prev => ({ ...prev, status, loading: false }));
    }, 1500);
  };

  const tabs = [
    { id: 'search', label: 'Book Travel', icon: Search, color: 'from-blue-500 to-purple-500' },
    { id: 'pnr', label: 'PNR Status', icon: Ticket, color: 'from-green-500 to-emerald-500' },
    { id: 'train', label: 'Live Train', icon: Train, color: 'from-indigo-500 to-blue-500' },
    { id: 'offers', label: 'Hot Deals', icon: StarIcon, color: 'from-orange-500 to-red-500' }
  ];

  const services = [
    { id: 'flight', icon: Plane, label: 'Flights', color: 'from-sky-400 to-blue-500', bg: 'bg-sky-500/20' },
    { id: 'train', icon: Train, label: 'Trains', color: 'from-green-400 to-emerald-500', bg: 'bg-green-500/20' },
    { id: 'hotel', icon: Hotel, label: 'Hotels', color: 'from-orange-400 to-red-500', bg: 'bg-orange-500/20' },
    { id: 'event', icon: Ticket, label: 'Events', color: 'from-purple-400 to-pink-500', bg: 'bg-purple-500/20' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Sliding Background Images */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <motion.div
            key={index}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${image})` }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{
              opacity: index === currentBgIndex ? 1 : 0,
              scale: index === currentBgIndex ? 1 : 1.05
            }}
            transition={{ duration: 2.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        ))}
        
        {/* Light overlay for text readability */}
        <div className="absolute inset-0 bg-black/15" />
        
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1d91cc]/30 via-[#105274]/20 to-[#69949c]/30" />
      </div>

      {/* Dynamic Background Effects */}
      <div className="absolute inset-0">
        {/* Animated Mesh Gradient */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, #1d91cc 0%, transparent 50%), radial-gradient(circle at 80% 20%, #105274 0%, transparent 50%), radial-gradient(circle at 40% 80%, #69949c 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, #1d91cc 0%, transparent 50%), radial-gradient(circle at 20% 20%, #105274 0%, transparent 50%), radial-gradient(circle at 60% 80%, #69949c 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, #1d91cc 0%, transparent 50%), radial-gradient(circle at 80% 20%, #105274 0%, transparent 50%), radial-gradient(circle at 40% 80%, #69949c 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Animated Gradient Blobs */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-[#1d91cc]/30 to-[#69949c]/30 rounded-full filter blur-3xl"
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
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-[#69949c]/25 to-[#d4e9f0]/25 rounded-full filter blur-3xl"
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
        
        {/* Animated Stars */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.5, 1, 0.5],
              rotate: [0, 360]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          >
            <StarIcon className="w-4 h-4 text-white/30" />
          </motion.div>
        ))}
      </div>

      {/* Background Image Indicators */}
      <div className="absolute bottom-20 right-8 z-20 flex flex-col gap-2">
        {backgroundImages.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentBgIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentBgIndex 
                ? 'bg-white shadow-lg scale-125' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-3 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="h-6 w-6 text-yellow-400" />
              </motion.div>
              <span className="text-yellow-400 font-bold text-lg">Smart Travel Platform</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="h-6 w-6 text-yellow-400" />
              </motion.div>
            </motion.div>
            
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.span 
                className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                {currentText}
                <motion.span
                  className="inline-block w-1 h-12 md:h-16 lg:h-20 bg-white ml-2"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </motion.span>
              <span className="block text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
                All in One Platform
              </span>
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Your one-stop destination for all travel and entertainment bookings
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {[
                { number: '10M+', label: 'Happy Travelers', icon: Users },
                { number: '50K+', label: 'Daily Bookings', icon: Ticket },
                { number: '99.9%', label: 'Uptime', icon: Shield }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <motion.div
                    className="text-3xl font-black text-white mb-1"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-400 text-sm flex items-center justify-center gap-1">
                    <stat.icon className="h-4 w-4" />
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button
                className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl overflow-hidden group"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Start Booking
                  <ArrowRight className="h-5 w-5" />
                </span>
              </motion.button>
              
              <motion.button
                className="border-2 border-white/50 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 backdrop-blur-sm group"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center gap-2">
                  <Globe className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                  Explore Deals
                </span>
              </motion.button>
            </motion.div>
          </div>

          {/* Enhanced Booking Widget */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-2xl"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              {/* Tab Navigation */}
              <div className="flex space-x-2 mb-6 bg-white/5 p-2 rounded-2xl">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
                      activeTab === tab.id
                        ? `bg-gradient-to-r ${tab.color} text-white shadow-lg`
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span className="hidden sm:block">{tab.label}</span>
                  </motion.button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'search' && (
                  <motion.div
                    key="search"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    {/* Service Selection */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {services.map((service) => (
                        <motion.button
                          key={service.id}
                          className={`p-3 rounded-xl ${service.bg} border border-white/20 text-white hover:scale-105 transition-all`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <service.icon className="h-5 w-5 mx-auto mb-1" />
                          <div className="text-xs font-medium">{service.label}</div>
                        </motion.button>
                      ))}
                    </div>

                    {/* From/To Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                        <MapPin className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="From"
                          value={searchData.from}
                          onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
                        />
                      </motion.div>
                      
                      <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                        <MapPin className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="To"
                          value={searchData.to}
                          onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-4 focus:ring-purple-500/30"
                        />
                      </motion.div>
                    </div>

                    {/* Date Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                        <Calendar className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                        <input
                          type="date"
                          value={searchData.date}
                          onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white focus:outline-none focus:ring-4 focus:ring-green-500/30"
                        />
                      </motion.div>
                      
                      <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                        <Calendar className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                        <input
                          type="date"
                          placeholder="Return (Optional)"
                          value={searchData.returnDate}
                          onChange={(e) => setSearchData({...searchData, returnDate: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white focus:outline-none focus:ring-4 focus:ring-pink-500/30"
                        />
                      </motion.div>
                    </div>

                    {/* Passengers & Class */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                        <Users className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                        <select 
                          value={searchData.passengers}
                          onChange={(e) => setSearchData({...searchData, passengers: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white focus:outline-none"
                        >
                          <option value="1" className="bg-gray-800">1 Passenger</option>
                          <option value="2" className="bg-gray-800">2 Passengers</option>
                          <option value="3+" className="bg-gray-800">3+ Passengers</option>
                        </select>
                      </motion.div>
                      
                      <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                        <StarIcon className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                        <select 
                          value={searchData.class}
                          onChange={(e) => setSearchData({...searchData, class: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white focus:outline-none"
                        >
                          <option value="economy" className="bg-gray-800">Economy</option>
                          <option value="business" className="bg-gray-800">Business</option>
                          <option value="first" className="bg-gray-800">First Class</option>
                        </select>
                      </motion.div>
                    </div>

                    <motion.button
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-xl relative overflow-hidden group"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100"
                        transition={{ duration: 0.3 }}
                      />
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <Search className="h-5 w-5" />
                        Search & Compare
                      </span>
                    </motion.button>
                  </motion.div>
                )}

                {activeTab === 'pnr' && (
                  <motion.div
                    key="pnr"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">Check PNR Status</h3>
                      <p className="text-gray-300">Track your booking in real-time</p>
                    </div>

                    <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                      <Ticket className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter PNR Number"
                        value={pnrData.pnr}
                        onChange={(e) => setPnrData({...pnrData, pnr: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-4 focus:ring-green-500/30"
                      />
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                      {['Train', 'Flight'].map((type) => (
                        <motion.button
                          key={type}
                          onClick={() => setPnrData({...pnrData, type: type.toLowerCase()})}
                          className={`py-3 px-4 rounded-xl font-medium transition-all ${
                            pnrData.type === type.toLowerCase()
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {type}
                        </motion.button>
                      ))}
                    </div>

                    <motion.button
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-xl"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <Clock className="h-5 w-5" />
                        Check Status
                      </span>
                    </motion.button>
                  </motion.div>
                )}

                {activeTab === 'train' && (
                  <motion.div
                    key="train"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">🚆 Live Train Status</h3>
                      <p className="text-gray-300">Track your train in real-time</p>
                    </div>

                    <motion.div className="relative" whileHover={{ scale: 1.02 }}>
                      <Train className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter Train Number or Name (12345, Rajdhani)"
                        value={trainData.number}
                        onChange={(e) => setTrainData(prev => ({ ...prev, number: e.target.value }))}
                        className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
                        onKeyPress={(e) => e.key === 'Enter' && handleTrainSearch()}
                      />
                    </motion.div>

                    <motion.button
                      onClick={handleTrainSearch}
                      disabled={trainData.loading || !trainData.number}
                      className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-xl disabled:opacity-50"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center gap-2">
                        {trainData.loading ? (
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                            <Clock className="h-5 w-5" />
                          </motion.div>
                        ) : (
                          <Train className="h-5 w-5" />
                        )}
                        {trainData.loading ? 'Tracking...' : 'Track Train'}
                      </span>
                    </motion.button>

                    {trainData.status && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gradient-to-r from-indigo-500/20 to-blue-500/20 p-4 rounded-2xl border border-indigo-500/30"
                      >
                        <div className="flex justify-between items-center mb-3">
                          <div>
                            <h4 className="text-white font-bold">{trainData.status.trainName}</h4>
                            <p className="text-indigo-300 text-sm">#{trainData.status.trainNumber}</p>
                          </div>
                          <div className={`px-3 py-1 rounded-xl text-xs font-bold ${
                            trainData.status.status === 'on-time' ? 'bg-green-500/30 text-green-300' :
                            trainData.status.status === 'delayed' ? 'bg-yellow-500/30 text-yellow-300' :
                            'bg-blue-500/30 text-blue-300'
                          }`}>
                            {trainData.status.status.toUpperCase()}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-gray-400">Current</p>
                            <p className="text-white font-medium">{trainData.status.currentStation}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Next</p>
                            <p className="text-white font-medium">{trainData.status.nextStation}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Platform</p>
                            <p className="text-white font-medium">{trainData.status.platform}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Speed</p>
                            <p className="text-white font-medium">{trainData.status.speed} km/h</p>
                          </div>
                        </div>
                        {trainData.status.delay > 0 && (
                          <div className="mt-3 p-2 bg-yellow-500/20 rounded-xl">
                            <p className="text-yellow-300 text-sm font-medium">⚠️ Delayed by {trainData.status.delay} minutes</p>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {trainData.status === null && !trainData.loading && trainData.number && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-500/20 p-4 rounded-2xl border border-red-500/30 text-center"
                      >
                        <AlertCircle className="h-8 w-8 text-red-400 mx-auto mb-2" />
                        <p className="text-red-300 font-medium">Train not found</p>
                        <p className="text-gray-400 text-sm">Try: 12345, Rajdhani, Shatabdi</p>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'offers' && (
                  <motion.div
                    key="offers"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">🔥 Hot Deals</h3>
                      <p className="text-gray-300">Limited time offers</p>
                    </div>

                    {[
                      { title: 'Flight Sale', discount: '50% OFF', code: 'FLY50' },
                      { title: 'Hotel Deals', discount: '30% OFF', code: 'STAY30' },
                      { title: 'Train Booking', discount: '25% OFF', code: 'RAIL25' }
                    ].map((offer, index) => (
                      <motion.div
                        key={offer.title}
                        className="bg-gradient-to-r from-orange-500/20 to-red-500/20 p-4 rounded-2xl border border-orange-500/30"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <h4 className="text-white font-bold">{offer.title}</h4>
                            <p className="text-orange-300 text-sm">Code: {offer.code}</p>
                          </div>
                          <div className="text-2xl font-black text-orange-400">{offer.discount}</div>
                        </div>
                      </motion.div>
                    ))}

                    <motion.button
                      className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-xl"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        View All Offers
                      </span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.2 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/60 text-sm font-medium">Discover More</span>
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
              animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <ChevronDown className="h-4 w-4 text-white/60 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default EnhancedHeroSection;