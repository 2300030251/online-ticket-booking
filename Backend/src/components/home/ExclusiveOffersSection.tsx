import React from 'react';
import { motion } from 'framer-motion';
import { Percent, Gift, GraduationCap, Zap } from 'lucide-react';

const ExclusiveOffersSection: React.FC = () => {
  const offers = [
    {
      id: 1,
      title: 'Weekend Movie Bonanza',
      description: 'Get 50% off on all weekend movie bookings',
      discount: '50% OFF',
      badge: 'Hot Deal',
      badgeEmoji: '🔥',
      icon: <Percent className="h-6 w-6" />,
      gradient: 'from-red-500 to-orange-500',
      glowColor: 'rgba(239, 68, 68, 0.4)'
    },
    {
      id: 2,
      title: 'Concert Combo Offer',
      description: 'Book 2 concert tickets and get 1 free',
      discount: 'Buy 2 Get 1',
      badge: 'Limited Time',
      badgeEmoji: '⚡',
      icon: <Gift className="h-6 w-6" />,
      gradient: 'from-purple-500 to-pink-500',
      glowColor: 'rgba(147, 51, 234, 0.4)'
    },
    {
      id: 3,
      title: 'Student Special',
      description: 'Exclusive 30% discount for students',
      discount: '30% OFF',
      badge: 'Student Only',
      badgeEmoji: '🎓',
      icon: <GraduationCap className="h-6 w-6" />,
      gradient: 'from-green-500 to-teal-500',
      glowColor: 'rgba(34, 197, 94, 0.4)'
    },
    {
      id: 4,
      title: 'Holiday Package Deal',
      description: 'Save big on festive season bookings',
      discount: '40% OFF',
      badge: 'Festive Deal',
      badgeEmoji: '🎉',
      icon: <Zap className="h-6 w-6" />,
      gradient: 'from-blue-500 to-indigo-500',
      glowColor: 'rgba(59, 130, 246, 0.4)'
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
            Exclusive Offers & Discounts
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Limited time deals you don't want to miss
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              className={`relative bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700 cursor-pointer overflow-hidden group`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                rotateY: 8, 
                rotateX: 5,
                scale: 1.05,
                boxShadow: `0 20px 40px ${offer.glowColor}`
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Animated Badge */}
              <motion.div
                className={`absolute -top-2 -right-2 bg-gradient-to-r ${offer.gradient} text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg`}
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                <span className="text-sm">{offer.badgeEmoji}</span>
                {offer.badge}
              </motion.div>

              {/* Glowing Effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${offer.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}
              />

              <div className="relative z-10">
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-r ${offer.gradient} rounded-2xl flex items-center justify-center mb-4 mx-auto`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="text-white">
                    {offer.icon}
                  </div>
                </motion.div>

                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 text-center">
                  {offer.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 text-center">
                  {offer.description}
                </p>

                <div className="text-center mb-4">
                  <span className={`text-2xl font-bold bg-gradient-to-r ${offer.gradient} bg-clip-text text-transparent`}>
                    {offer.discount}
                  </span>
                </div>

                <motion.button
                  className={`w-full bg-gradient-to-r ${offer.gradient} text-white py-3 rounded-xl font-semibold relative overflow-hidden group`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">Claim Offer</span>
                  <motion.div
                    className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.button>
              </div>

              {/* Floating Particles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white/30 rounded-full"
                  style={{
                    left: `${20 + i * 30}%`,
                    top: `${20 + i * 20}%`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExclusiveOffersSection;