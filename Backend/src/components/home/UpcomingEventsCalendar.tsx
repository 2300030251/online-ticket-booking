import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

const UpcomingEventsCalendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());

  const events = {
    15: { title: 'Avengers Movie', time: '7:00 PM', venue: 'Cinema Hall 1', type: 'Movie' },
    18: { title: 'Rock Concert', time: '8:30 PM', venue: 'Madison Square', type: 'Concert' },
    22: { title: 'NBA Game', time: '6:00 PM', venue: 'Sports Arena', type: 'Sports' },
    25: { title: 'Comedy Show', time: '9:00 PM', venue: 'Comedy Club', type: 'Entertainment' },
    28: { title: 'Music Festival', time: '5:00 PM', venue: 'Central Park', type: 'Concert' }
  };

  const getDaysInMonth = () => {
    const date = new Date();
    const year = date.getFullYear();
    const firstDay = new Date(year, currentMonth, 1).getDay();
    const daysInMonth = new Date(year, currentMonth + 1, 0).getDate();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const days = getDaysInMonth();
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Upcoming Events Calendar
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Click on highlighted dates to see event details
          </p>
        </motion.div>

        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => setCurrentMonth(prev => prev - 1)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600 dark:text-gray-300" />
            </button>
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-purple-500" />
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {monthNames[currentMonth]} 2024
              </h3>
            </div>
            <button
              onClick={() => setCurrentMonth(prev => prev + 1)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-gray-600 dark:text-gray-300" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-gray-500 dark:text-gray-400 font-semibold py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => (
              <motion.div
                key={index}
                className={`aspect-square flex items-center justify-center rounded-xl cursor-pointer relative text-sm font-medium ${
                  day === null 
                    ? '' 
                    : events[day as keyof typeof events]
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => day && events[day as keyof typeof events] && setSelectedDate(day)}
                whileHover={day ? { scale: 1.1 } : {}}
                whileTap={day ? { scale: 0.95 } : {}}
                animate={
                  events[day as keyof typeof events] 
                    ? { 
                        boxShadow: [
                          '0 0 0 rgba(139, 92, 246, 0)',
                          '0 0 20px rgba(139, 92, 246, 0.6)',
                          '0 0 0 rgba(139, 92, 246, 0)'
                        ]
                      }
                    : {}
                }
                transition={{ duration: 2, repeat: Infinity }}
              >
                {day}
                {events[day as keyof typeof events] && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <AnimatePresence>
          {selectedDate && events[selectedDate as keyof typeof events] && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDate(null)}
            >
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 max-w-md mx-4 shadow-2xl"
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {events[selectedDate as keyof typeof events].title}
                  </h3>
                  <span className="inline-block bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm font-medium">
                    {events[selectedDate as keyof typeof events].type}
                  </span>
                </div>
                
                <div className="space-y-4 text-gray-600 dark:text-gray-300 mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-purple-500" />
                    <span>December {selectedDate}, 2024</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-purple-500" />
                    <span>{events[selectedDate as keyof typeof events].time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-purple-500" />
                    <span>{events[selectedDate as keyof typeof events].venue}</span>
                  </div>
                </div>
                
                <motion.button
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Now
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default UpcomingEventsCalendar;