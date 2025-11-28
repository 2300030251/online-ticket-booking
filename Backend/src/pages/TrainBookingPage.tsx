import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Clock, ArrowRight, Filter, ChevronDown, Zap, Wifi, Coffee, Car } from 'lucide-react';

interface Train {
  id: string;
  name: string;
  number: string;
  departure: string;
  arrival: string;
  duration: string;
  price: { sleeper: number; ac3: number; ac2: number; ac1: number };
  available: boolean;
  amenities: string[];
  type: string;
}

const TrainBookingPage: React.FC = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });
  const [showFilters, setShowFilters] = useState(false);
  const [trains, setTrains] = useState<Train[]>([]);
  const [loading, setLoading] = useState(false);

  const mockTrains: Train[] = [
    {
      id: '1',
      name: 'Rajdhani Express',
      number: '12001',
      departure: '16:55',
      arrival: '09:55+1',
      duration: '17h 00m',
      price: { sleeper: 450, ac3: 1200, ac2: 1700, ac1: 2800 },
      available: true,
      amenities: ['wifi', 'food', 'ac'],
      type: 'Superfast'
    },
    {
      id: '2',
      name: 'Shatabdi Express',
      number: '12002',
      departure: '06:00',
      arrival: '14:00',
      duration: '8h 00m',
      price: { sleeper: 0, ac3: 800, ac2: 1200, ac1: 2000 },
      available: true,
      amenities: ['wifi', 'food', 'ac'],
      type: 'Express'
    },
    {
      id: '3',
      name: 'Duronto Express',
      number: '12259',
      departure: '22:20',
      arrival: '12:30+1',
      duration: '14h 10m',
      price: { sleeper: 380, ac3: 1000, ac2: 1400, ac1: 2300 },
      available: true,
      amenities: ['food', 'ac'],
      type: 'Non-stop'
    }
  ];

  useEffect(() => {
    setTrains(mockTrains);
  }, []);

  const amenityIcons = {
    wifi: <Wifi className="h-4 w-4" />,
    food: <Coffee className="h-4 w-4" />,
    ac: <Car className="h-4 w-4" />
  };

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-blue-600/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200)'
          }}
        />
        
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl mx-auto">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Book Train Tickets
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-8 opacity-90"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Travel across the country with comfort and convenience
            </motion.p>

            {/* Search Bar */}
            <motion.div
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl max-w-4xl mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="From"
                    value={searchData.from}
                    onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="To"
                    value={searchData.to}
                    onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="date"
                    value={searchData.date}
                    onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <select
                    value={searchData.passengers}
                    onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  >
                    <option value={1}>1 Passenger</option>
                    <option value={2}>2 Passengers</option>
                    <option value={3}>3 Passengers</option>
                    <option value={4}>4 Passengers</option>
                  </select>
                </div>
                <motion.button
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Search className="h-5 w-5 mx-auto" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Train Listings */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Available Trains ({trains.length})
            </h2>
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-xl shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              <Filter className="h-5 w-5" />
              Filters
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </motion.button>
          </div>

          {/* Train Cards */}
          <div className="space-y-6">
            {trains.map((train, index) => (
              <motion.div
                key={train.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Train Info */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        {train.type}
                      </span>
                      <Zap className="h-4 w-4 text-yellow-500" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                      {train.name}
                    </h3>
                    <p className="text-gray-500 text-sm">#{train.number}</p>
                  </div>

                  {/* Timing */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center justify-between">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {train.departure}
                        </div>
                        <div className="text-sm text-gray-500">Departure</div>
                      </div>
                      <div className="flex-1 mx-4">
                        <div className="flex items-center justify-center">
                          <div className="h-px bg-gray-300 flex-1"></div>
                          <div className="mx-2 text-sm text-gray-500">{train.duration}</div>
                          <div className="h-px bg-gray-300 flex-1"></div>
                        </div>
                        <div className="text-center mt-1">
                          <ArrowRight className="h-4 w-4 mx-auto text-gray-400" />
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {train.arrival}
                        </div>
                        <div className="text-sm text-gray-500">Arrival</div>
                      </div>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-2 mb-2">
                      {train.amenities.map((amenity) => (
                        <div key={amenity} className="text-gray-400">
                          {amenityIcons[amenity as keyof typeof amenityIcons]}
                        </div>
                      ))}
                    </div>
                    <div className="text-sm text-gray-500">Amenities included</div>
                  </div>

                  {/* Pricing */}
                  <div className="lg:col-span-3">
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {train.price.sleeper > 0 && (
                        <div className="text-center p-2 border rounded-lg">
                          <div className="text-sm text-gray-500">SL</div>
                          <div className="font-bold">₹{train.price.sleeper}</div>
                        </div>
                      )}
                      <div className="text-center p-2 border rounded-lg">
                        <div className="text-sm text-gray-500">3AC</div>
                        <div className="font-bold">₹{train.price.ac3}</div>
                      </div>
                      <div className="text-center p-2 border rounded-lg">
                        <div className="text-sm text-gray-500">2AC</div>
                        <div className="font-bold">₹{train.price.ac2}</div>
                      </div>
                      <div className="text-center p-2 border rounded-lg">
                        <div className="text-sm text-gray-500">1AC</div>
                        <div className="font-bold">₹{train.price.ac1}</div>
                      </div>
                    </div>
                    <motion.button
                      className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-2 rounded-lg font-semibold"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Book Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <motion.button
              className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Load More Trains
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrainBookingPage;