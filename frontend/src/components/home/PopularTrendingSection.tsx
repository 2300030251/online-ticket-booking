import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Star } from 'lucide-react';

const PopularTrendingSection: React.FC = () => {
  const trendingItems = [
    {
      id: 1,
      type: 'Movie',
      title: 'Avatar: The Way of Water',
      image: 'https://images.unsplash.com/photo-1489599904472-af35ff2c7c3f?w=400',
      date: 'Dec 16, 2023',
      location: 'Multiple Cinemas',
      rating: 4.8,
      price: 12
    },
    {
      id: 2,
      type: 'Concert',
      title: 'Ed Sheeran Live',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
      date: 'Jan 20, 2024',
      location: 'Madison Square Garden',
      rating: 4.9,
      price: 85
    },
    {
      id: 3,
      type: 'Sports',
      title: 'NBA Finals Game 7',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
      date: 'Jun 15, 2024',
      location: 'Staples Center',
      rating: 4.7,
      price: 150
    },
    {
      id: 4,
      type: 'Movie',
      title: 'Spider-Man: No Way Home',
      image: 'https://images.unsplash.com/photo-1489599904472-af35ff2c7c3f?w=400',
      date: 'Dec 17, 2023',
      location: 'IMAX Theaters',
      rating: 4.6,
      price: 18
    },
    {
      id: 5,
      type: 'Concert',
      title: 'Taylor Swift Eras Tour',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
      date: 'Mar 10, 2024',
      location: 'MetLife Stadium',
      rating: 5.0,
      price: 120
    },
    {
      id: 6,
      type: 'Sports',
      title: 'Champions League Final',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
      date: 'May 25, 2024',
      location: 'Wembley Stadium',
      rating: 4.8,
      price: 200
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#d4e9f0] via-[#d4e9f0] to-[#69949c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Popular & Trending
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Don't miss out on the hottest events everyone's talking about
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700 relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {item.type}
                </div>
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-sm flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  {item.rating}
                </div>
                
                {/* Glowing Border Animation */}
                <motion.div
                  className="absolute inset-0 border-2 border-transparent rounded-t-3xl"
                  whileHover={{
                    borderColor: '#8b5cf6',
                    boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <div className="space-y-2 mb-4">
                  <p className="text-gray-600 dark:text-gray-300 flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4" />
                    {item.location}
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    ${item.price}
                  </span>
                  <motion.button
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-xl font-semibold relative overflow-hidden group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="relative z-10">Book Now</span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularTrendingSection;