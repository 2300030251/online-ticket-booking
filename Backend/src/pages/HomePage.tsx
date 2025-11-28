import React from 'react';
import EnhancedHeroSection from '../components/home/EnhancedHeroSection';
import ServicesSection from '../components/home/ServicesSection';
import HotelSection from '../components/home/HotelSection';
import TrainSection from '../components/home/TrainSection';
import FlightSection from '../components/home/FlightSection';
import HolidaySection from '../components/home/HolidaySection';
import BusSection from '../components/home/BusSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ExclusiveOffersSection from '../components/home/ExclusiveOffersSection';
import PopularTrendingSection from '../components/home/PopularTrendingSection';
import UpcomingEventsCalendar from '../components/home/UpcomingEventsCalendar';
import { motion } from 'framer-motion';
import Chatbot from '../components/ui/Chatbot';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative overflow-hidden scroll-smooth">
      {/* Animated background elements - Mobile Responsive */}
      <motion.div 
        className="absolute top-10 right-5 md:top-20 md:right-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full bg-blue-500 opacity-10 blur-3xl hidden sm:block"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 10, 0],
          y: [0, -10, 0],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      />
      <motion.div 
        className="absolute bottom-20 left-5 md:bottom-40 md:left-10 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 rounded-full bg-purple-500 opacity-10 blur-3xl hidden sm:block"
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -15, 0],
          y: [0, 15, 0],
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      
      {/* Mobile Responsive Sections */}
      <div className="relative z-10">
        <EnhancedHeroSection />
        
        {/* Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <ServicesSection />
        </motion.div>
        
        {/* Hotel Booking Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <HotelSection />
        </motion.div>
        
        {/* Train Booking Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <TrainSection />
        </motion.div>
        
        {/* Flight Booking Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <FlightSection />
        </motion.div>
        
        {/* Holiday Booking Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <HolidaySection />
        </motion.div>
        
        {/* Bus Booking Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <BusSection />
        </motion.div>
        
        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <WhyChooseUsSection />
        </motion.div>
        
        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <TestimonialsSection />
        </motion.div>
        
        {/* Exclusive Offers Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <ExclusiveOffersSection />
        </motion.div>
        
        {/* Popular & Trending Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <PopularTrendingSection />
        </motion.div>
        
        {/* Upcoming Events Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <UpcomingEventsCalendar />
        </motion.div>
      </div>
      
      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default HomePage;