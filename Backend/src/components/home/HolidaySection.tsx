import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Star, Plane, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const HolidaySection: React.FC = () => {
  const packages = [
    {
      id: 1,
      title: 'Beach Escape – Maldives',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400',
      duration: '5 Days / 4 Nights',
      price: 1599,
      originalPrice: 1999,
      rating: 4.8,
      location: 'Maldives'
    },
    {
      id: 2,
      title: 'Swiss Alps Adventure',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      duration: '7 Days / 6 Nights',
      price: 1299,
      originalPrice: 1599,
      rating: 4.9,
      location: 'Switzerland'
    },
    {
      id: 3,
      title: 'Bali Paradise Getaway',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400',
      duration: '4 Days / 3 Nights',
      price: 899,
      originalPrice: 1199,
      rating: 4.7,
      location: 'Bali, Indonesia'
    },
    {
      id: 4,
      title: 'Tokyo Cultural Experience',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
      duration: '6 Days / 5 Nights',
      price: 1099,
      originalPrice: 1399,
      rating: 4.6,
      location: 'Tokyo, Japan'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#d4e9f0] via-[#d4e9f0] to-[#69949c] relative overflow-hidden">
      {/* Background Elements */}
      <motion.div
        className="absolute top-20 left-10 text-pink-200"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Plane size={40} />
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-20 text-orange-200"
        animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <Camera size={35} />
      </motion.div>
      <motion.div
        className="absolute top-1/2 right-10 text-pink-200"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        ✈️
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Plan Your Perfect Holiday
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Discover top destinations and book your dream holiday
          </motion.p>
        </motion.div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Save ${pkg.originalPrice - pkg.price}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {pkg.rating}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{pkg.title}</h3>
                <p className="text-gray-600 mb-2 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {pkg.location}
                </p>
                <p className="text-gray-600 mb-4 flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {pkg.duration}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-pink-600">${pkg.price}</span>
                    <span className="text-gray-400 line-through ml-2 text-sm">${pkg.originalPrice}</span>
                  </div>
                </div>
                
                <motion.button
                  className="w-full bg-gradient-to-r from-pink-500 to-orange-500 text-white py-3 rounded-xl font-semibold relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">Book Now</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <Link to="/holiday-booking">
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View All Holiday Packages</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HolidaySection;