import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const ServicesSection: React.FC = () => {
  const services = [
    {
      id: 'entertainment',
      title: 'Entertainment',
      description: 'Book tickets for movies, concerts, and sports events',
      icon: '🎭',
      gradient: 'from-purple-500 to-pink-500',
      hoverGradient: 'from-purple-600 to-pink-600',
      link: '/entertainment',
      bgPattern: '🎬🎶🏟️'
    },
    {
      id: 'hotel',
      title: 'Hotel Booking',
      description: 'Find and book the best hotels at your destination',
      icon: '🏨',
      gradient: 'from-blue-500 to-cyan-500',
      hoverGradient: 'from-blue-600 to-cyan-600',
      link: '/hotel-booking',
      bgPattern: '🛏️🌟🏖️'
    },
    {
      id: 'train',
      title: 'Train Booking',
      description: 'Book train tickets easily and quickly',
      icon: '🚆',
      gradient: 'from-green-500 to-emerald-500',
      hoverGradient: 'from-green-600 to-emerald-600',
      link: '/train-booking',
      bgPattern: '🚄⚡🌍'
    },
    {
      id: 'flight',
      title: 'Flight Booking',
      description: 'Book flights at the best prices in seconds',
      icon: '✈️',
      gradient: 'from-sky-500 to-indigo-500',
      hoverGradient: 'from-sky-600 to-indigo-600',
      link: '/flight-booking',
      bgPattern: '☁️🌎🛫'
    }
  ];



  return (
    <section id="services-section" className="py-20 px-4 bg-gradient-to-br from-[#d4e9f0] via-[#d4e9f0] to-[#69949c] relative overflow-hidden">
      {/* Background Animation */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 rounded-full bg-purple-200/30 dark:bg-purple-800/30 blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-blue-200/30 dark:bg-blue-800/30 blur-xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 40, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex items-center justify-center gap-2 mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="h-6 w-6 text-purple-500" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Book Your Next Adventure
            </h2>
            <Sparkles className="h-6 w-6 text-blue-500" />
          </motion.div>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Movies, Concerts, Sports, Hotels, Flights, and Trains – all in one place
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, type: "spring", stiffness: 100, damping: 12 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.05,
                rotateY: 5
              }}
              whileTap={{ scale: 0.95 }}
              className="group relative"
            >
              <Link to={service.link}>
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${service.gradient} p-8 shadow-xl hover:shadow-2xl transition-all duration-500 h-80`}>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 right-4 text-4xl animate-bounce">
                      {service.bgPattern.charAt(0)}
                    </div>
                    <div className="absolute bottom-8 left-4 text-2xl animate-pulse">
                      {service.bgPattern.charAt(1)}
                    </div>
                    <div className="absolute top-1/2 right-8 text-3xl animate-bounce delay-300">
                      {service.bgPattern.charAt(2)}
                    </div>
                  </div>

                  {/* Gradient Overlay on Hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.hoverGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between text-white">
                    <div>
                      <motion.div
                        className="text-6xl mb-4"
                        whileHover={{
                          scale: 1.2,
                          rotate: [0, -10, 10, 0]
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        {service.icon}
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-white transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-white/90 group-hover:text-white transition-colors leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Action Button */}
                    <motion.div
                      className="flex items-center gap-2 text-white/80 group-hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <span className="font-semibold">Explore Now</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <ArrowRight className="h-5 w-5" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    initial={{ x: '-100%' }}
                    whileHover={{
                      x: '200%',
                      transition: { duration: 0.8, ease: "easeInOut" }
                    }}
                  />

                  {/* Floating Particles */}
                  <motion.div
                    className="absolute top-4 left-4 w-2 h-2 bg-white/40 rounded-full"
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.4, 1, 0.4]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  />
                  <motion.div
                    className="absolute bottom-8 right-8 w-1 h-1 bg-white/60 rounded-full"
                    animate={{
                      y: [0, -15, 0],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-lg text-[#105274] mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Ready to start your journey? Choose your adventure above!
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            whileHover={{ scale: 1.02 }}
          >
            {['🎯', '⚡', '🌟', '🚀'].map((emoji, index) => (
              <motion.span
                key={index}
                className="text-2xl"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;