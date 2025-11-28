import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Train, Clock, MapPin, AlertCircle, CheckCircle, Navigation, Zap } from 'lucide-react';

interface TrainStatus {
  trainNumber: string;
  trainName: string;
  status: 'on-time' | 'delayed' | 'running';
  currentStation: string;
  nextStation: string;
  delay: number;
  platform: string;
  speed: number;
  distance: number;
}

const LiveTrainStatus: React.FC = () => {
  const [trainNumber, setTrainNumber] = useState('');
  const [trainStatus, setTrainStatus] = useState<TrainStatus | null>(null);
  const [loading, setLoading] = useState(false);

  const mockData: Record<string, TrainStatus> = {
    '12345': {
      trainNumber: '12345',
      trainName: 'Rajdhani Express',
      status: 'running',
      currentStation: 'New Delhi',
      nextStation: 'Kanpur Central',
      delay: 15,
      platform: '12',
      speed: 110,
      distance: 45
    },
    '54321': {
      trainNumber: '54321',
      trainName: 'Shatabdi Express',
      status: 'on-time',
      currentStation: 'Mumbai Central',
      nextStation: 'Pune Junction',
      delay: 0,
      platform: '8',
      speed: 95,
      distance: 12
    }
  };

  const handleSearch = () => {
    if (!trainNumber) return;
    setLoading(true);
    
    setTimeout(() => {
      setTrainStatus(mockData[trainNumber] || null);
      setLoading(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-time': return 'from-green-500 to-emerald-500';
      case 'delayed': return 'from-yellow-500 to-orange-500';
      case 'running': return 'from-blue-500 to-purple-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-4">
      <div className="max-w-4xl mx-auto">
        
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Train className="h-8 w-8 text-blue-400" />
            <h1 className="text-4xl font-black text-white">Live Train Status</h1>
            <Zap className="h-8 w-8 text-yellow-400" />
          </div>
          <p className="text-gray-300 text-lg">Track your train in real-time</p>
        </motion.div>

        <motion.div
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Train className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Enter Train Number (e.g., 12345)"
                value={trainNumber}
                onChange={(e) => setTrainNumber(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            
            <motion.button
              onClick={handleSearch}
              disabled={loading || !trainNumber}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold disabled:opacity-50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? 'Tracking...' : 'Track Train'}
            </motion.button>
          </div>
        </motion.div>

        <AnimatePresence>
          {trainStatus && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white">{trainStatus.trainName}</h2>
                  <p className="text-gray-300">Train #{trainStatus.trainNumber}</p>
                </div>
                <div className={`px-4 py-2 rounded-2xl bg-gradient-to-r ${getStatusColor(trainStatus.status)} text-white font-bold flex items-center gap-2`}>
                  {trainStatus.status === 'on-time' && <CheckCircle className="h-4 w-4" />}
                  {trainStatus.status === 'delayed' && <Clock className="h-4 w-4" />}
                  {trainStatus.status === 'running' && <Navigation className="h-4 w-4" />}
                  {trainStatus.status.toUpperCase()}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <MapPin className="h-6 w-6 text-blue-400 mb-2" />
                  <p className="text-gray-400 text-sm">Current Station</p>
                  <p className="text-white font-bold">{trainStatus.currentStation}</p>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <Navigation className="h-6 w-6 text-green-400 mb-2" />
                  <p className="text-gray-400 text-sm">Next Station</p>
                  <p className="text-white font-bold">{trainStatus.nextStation}</p>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <Clock className="h-6 w-6 text-yellow-400 mb-2" />
                  <p className="text-gray-400 text-sm">Delay</p>
                  <p className="text-white font-bold">
                    {trainStatus.delay > 0 ? `+${trainStatus.delay} min` : 'On Time'}
                  </p>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <Train className="h-6 w-6 text-purple-400 mb-2" />
                  <p className="text-gray-400 text-sm">Platform</p>
                  <p className="text-white font-bold">{trainStatus.platform}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-6 rounded-2xl border border-blue-500/30">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-bold text-lg">Current Speed</h3>
                    <Zap className="h-6 w-6 text-yellow-400" />
                  </div>
                  <div className="text-3xl font-black text-white mb-2">{trainStatus.speed} km/h</div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(trainStatus.speed / 160) * 100}%` }}
                      transition={{ duration: 1.5 }}
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 p-6 rounded-2xl border border-green-500/30">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-bold text-lg">Distance to Next</h3>
                    <MapPin className="h-6 w-6 text-green-400" />
                  </div>
                  <div className="text-3xl font-black text-white mb-2">{trainStatus.distance} km</div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full"
                      initial={{ width: "100%" }}
                      animate={{ width: `${Math.max(20, (trainStatus.distance / 100) * 100)}%` }}
                      transition={{ duration: 1.5 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {trainStatus === null && !loading && trainNumber && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 backdrop-blur-xl rounded-3xl p-8 border border-red-500/20 text-center"
            >
              <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Train Not Found</h3>
              <p className="text-gray-300">Please check the train number and try again.</p>
              <p className="text-gray-400 text-sm mt-2">Try: 12345 or 54321 for demo</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LiveTrainStatus;