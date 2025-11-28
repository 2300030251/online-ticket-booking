import React from 'react';
import { motion } from 'framer-motion';
import { Zap, CreditCard, Headphones, Gift } from 'lucide-react';

const WhyChooseUsSection: React.FC = () => {
  const benefits = [
    {
      id: 1,
      icon: <Zap className="h-8 w-8" />,
      emoji: '⚡',
      title: 'Fast & Easy Booking',
      description: 'Book your tickets in just 3 clicks with our streamlined process'
    },
    {
      id: 2,
      icon: <CreditCard className="h-8 w-8" />,
      emoji: '💳',
      title: 'Secure Payments',
      description: 'Your payment information is protected with bank-level security'
    },
    {
      id: 3,
      icon: <Headphones className="h-8 w-8" />,
      emoji: '📞',
      title: '24/7 Support',
      description: 'Get help anytime with our round-the-clock customer support'
    },
    {
      id: 4,
      icon: <Gift className="h-8 w-8" />,
      emoji: '🎁',
      title: 'Rewards & Cashback',
      description: 'Earn points and get cashback on every booking you make'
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
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We make booking simple, secure, and rewarding
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              initial={{ opacity: 0, x: -50, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div
                className="text-6xl mb-4"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1 + 0.3,
                  type: "spring",
                  stiffness: 200
                }}
                viewport={{ once: true }}
              >
                {benefit.emoji}
              </motion.div>

              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                {benefit.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;