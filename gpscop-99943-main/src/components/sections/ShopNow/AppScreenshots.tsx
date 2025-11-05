
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Smartphone, MapPin, Bell, Activity, Shield, Clock, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const AppScreenshots = () => {
  const appFeatures = [
    {
      icon: MapPin,
      title: "Live Location",
      description: "Real-time tracking with street-level accuracy"
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Instant notifications for geo-fence and SOS"
    },
    {
      icon: Activity,
      title: "Activity Monitor",
      description: "Track movement patterns and daily activity"
    },
    {
      icon: Shield,
      title: "Safety Zones",
      description: "Set safe areas and get alerts when crossed"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gpscop-dark mb-4">
            Powerful Mobile App
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Control and monitor your tracker through our intuitive mobile application available on iOS and Android.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Mobile App Screenshots */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
              {/* Main Tracking Screen */}
              <div className="bg-gray-900 rounded-3xl p-1 shadow-2xl">
                <div className="bg-white rounded-3xl overflow-hidden h-[400px]">
                  {/* Status Bar */}
                  <div className="bg-gray-100 px-4 py-2 flex justify-between items-center text-xs">
                    <span className="font-semibold">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                    </div>
                  </div>
                  
                  {/* App Header */}
                  <div className="bg-gpscop-primary text-white p-4">
                    <h3 className="font-bold text-sm">GPSCop Tracker</h3>
                    <p className="text-xs opacity-90">Alex's Device</p>
                  </div>
                  
                  {/* Map Area */}
                  <div className="bg-gradient-to-br from-blue-100 to-green-100 h-40 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-gpscop-primary mx-auto mb-2" />
                      <div className="text-xs font-semibold text-gpscop-dark">Live Location</div>
                    </div>
                  </div>
                  
                  {/* Status Cards */}
                  <div className="p-4 space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-green-50 rounded-lg p-2 text-center">
                        <div className="font-bold text-green-600">98%</div>
                        <div className="text-gray-600">Battery</div>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-2 text-center">
                        <div className="font-bold text-blue-600">±3m</div>
                        <div className="text-gray-600">Accuracy</div>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-2 text-center">
                        <div className="font-bold text-purple-600">Safe</div>
                        <div className="text-gray-600">Zone</div>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <Shield className="w-5 h-5 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-semibold text-green-800">All Good</div>
                      <div className="text-xs text-green-600">Last update: 2 min ago</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alerts & History Screen */}
              <div className="bg-gray-900 rounded-3xl p-1 shadow-2xl">
                <div className="bg-white rounded-3xl overflow-hidden h-[400px]">
                  {/* Status Bar */}
                  <div className="bg-gray-100 px-4 py-2 flex justify-between items-center text-xs">
                    <span className="font-semibold">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                    </div>
                  </div>
                  
                  {/* App Header */}
                  <div className="bg-gpscop-primary text-white p-4">
                    <h3 className="font-bold text-sm">Recent Activity</h3>
                    <p className="text-xs opacity-90">Today's alerts</p>
                  </div>
                  
                  {/* Alerts List */}
                  <div className="p-4 space-y-3">
                    <div className="bg-red-50 rounded-lg p-3 border-l-4 border-red-400">
                      <div className="flex items-center gap-2 mb-1">
                        <Bell className="w-4 h-4 text-red-600" />
                        <span className="text-xs font-semibold text-red-800">SOS Alert</span>
                      </div>
                      <p className="text-xs text-red-600">Emergency button pressed</p>
                      <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                    </div>
                    
                    <div className="bg-yellow-50 rounded-lg p-3 border-l-4 border-yellow-400">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4 text-yellow-600" />
                        <span className="text-xs font-semibold text-yellow-800">Left Safe Zone</span>
                      </div>
                      <p className="text-xs text-yellow-600">Exited home area</p>
                      <p className="text-xs text-gray-500 mt-1">15 minutes ago</p>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-3 border-l-4 border-green-400">
                      <div className="flex items-center gap-2 mb-1">
                        <Shield className="w-4 h-4 text-green-600" />
                        <span className="text-xs font-semibold text-green-800">Arrived Safely</span>
                      </div>
                      <p className="text-xs text-green-600">Reached school location</p>
                      <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
                      <div className="flex items-center gap-2 mb-1">
                        <Activity className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-semibold text-blue-800">Activity Summary</span>
                      </div>
                      <p className="text-xs text-blue-600">2.5 km walked today</p>
                      <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Download badges */}
            <div className="flex justify-center gap-4 mt-8">
              <div className="bg-black text-white rounded-lg px-4 py-2 text-xs font-semibold flex items-center gap-2">
                <Download className="w-4 h-4" />
                App Store
              </div>
              <div className="bg-black text-white rounded-lg px-4 py-2 text-xs font-semibold flex items-center gap-2">
                <Download className="w-4 h-4" />
                Google Play
              </div>
            </div>
          </motion.div>

          {/* App Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gpscop-dark mb-6 flex items-center">
                  <Smartphone className="w-6 h-6 mr-3" />
                  Mobile App Features
                </h3>
                <div className="space-y-6">
                  {appFeatures.map((feature, index) => (
                    <motion.div 
                      key={index} 
                      className="flex items-start gap-4 p-4 bg-gpscop-light rounded-xl"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="w-12 h-12 bg-gpscop-primary rounded-xl flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gpscop-dark text-lg">{feature.title}</div>
                        <div className="text-gray-600">{feature.description}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-8 p-4 bg-gradient-to-r from-gpscop-primary to-gpscop-secondary rounded-xl text-white text-center">
                  <h4 className="font-bold mb-2">Available Now</h4>
                  <p className="text-sm opacity-90">Download for iOS and Android devices</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppScreenshots;
