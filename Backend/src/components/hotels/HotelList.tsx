import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Wifi, Coffee, Car, Waves, Heart, Calendar, Users } from 'lucide-react';
import { Hotel } from '../../types';

interface HotelListProps {
  onBookHotel?: (hotel: Hotel) => void;
}

const HotelList: React.FC<HotelListProps> = ({ onBookHotel }) => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/hotels?page=0&size=50');
      if (response.ok) {
        const data = await response.json();
        setHotels(data);
      }
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (hotelId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(hotelId)) {
        newFavorites.delete(hotelId);
      } else {
        newFavorites.add(hotelId);
      }
      return newFavorites;
    });
  };

  const amenityIcons = {
    wifi: <Wifi className="h-4 w-4" />,
    breakfast: <Coffee className="h-4 w-4" />,
    pool: <Waves className="h-4 w-4" />,
    parking: <Car className="h-4 w-4" />
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 animate-pulse">
            <div className="h-48 bg-gray-300 dark:bg-gray-700 rounded-lg mb-4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel, index) => (
          <motion.div
            key={hotel.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* Hotel Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400'}
                alt={hotel.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 right-3">
                <button
                  onClick={() => toggleFavorite(hotel.id)}
                  className={`p-2 rounded-full shadow-md transition-colors ${
                    favorites.has(hotel.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/90 text-gray-600 hover:text-red-500'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${favorites.has(hotel.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium ml-1">4.5</span>
              </div>
            </div>

            {/* Hotel Details */}
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1 text-gray-900 dark:text-white">{hotel.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2 flex items-center text-sm">
                <MapPin className="h-4 w-4 mr-1" />
                {hotel.address}, {hotel.city}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{hotel.description}</p>

              {/* Amenities */}
              <div className="flex items-center gap-2 mb-3">
                {hotel.amenities.slice(0, 4).map((amenity) => (
                  <div key={amenity} className="flex items-center gap-1 text-gray-500">
                    {amenityIcons[amenity as keyof typeof amenityIcons] || <span className="text-xs">{amenity}</span>}
                  </div>
                ))}
                {hotel.amenities.length > 4 && (
                  <span className="text-xs text-gray-500">+{hotel.amenities.length - 4}</span>
                )}
              </div>

              {/* Price and Rooms */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-2xl font-bold text-blue-600">${hotel.pricePerNight}</span>
                  <span className="text-gray-500 text-sm">/night</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Users className="h-4 w-4 mr-1" />
                  {hotel.totalRooms} rooms
                </div>
              </div>

              {/* Book Now Button */}
              <motion.button
                onClick={() => onBookHotel?.(hotel)}
                className="w-full bg-gradient-to-r from-blue-600 to-orange-500 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar className="h-4 w-4" />
                Book Now
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {hotels.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <MapPin className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No hotels found</h3>
          <p className="text-gray-600 dark:text-gray-400">Try adjusting your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default HotelList;
