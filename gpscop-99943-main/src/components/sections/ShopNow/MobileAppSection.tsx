
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Smartphone, MapPin, Shield, Bell } from 'lucide-react';

const MobileAppSection = () => {
  const appFeatures = [
    {
      icon: MapPin,
      title: "Geo-fencing Setup",
      description: "Create safe zones and get instant alerts when your loved ones enter or exit these areas"
    },
    {
      icon: Shield,
      title: "Real-time Tracking",
      description: "Monitor location with live updates, speed tracking, and detailed route history"
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Receive instant alerts for SOS, geo-fence violations, and device status updates"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="bg-gpscop-accent text-white mb-4">
            Mobile Application
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gpscop-dark mb-4">
            Powerful Mobile App Interface
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience seamless tracking with our intuitive mobile application. Set up geo-fences, monitor real-time locations, and stay connected with your loved ones.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* App Screenshots */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Geo-fencing Interface */}
              <Card className="hover:shadow-xl transition-all duration-300">
                <CardContent className="p-4">
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/37146bb5-1cf8-470c-9fb0-bcc815d2c767.png"
                      alt="Geo-fencing Setup Interface"
                      className="w-full h-auto rounded-lg shadow-md"
                    />
                    <Badge className="absolute top-2 left-2 bg-blue-600 text-white text-xs">
                      Geo-fencing
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-semibold text-gpscop-dark mb-2">Safe Zone Setup</h3>
                    <p className="text-sm text-gray-600">
                      Create circular, freeform, or landmark-based safe zones with customizable alerts
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Real-time Tracking Interface */}
              <Card className="hover:shadow-xl transition-all duration-300">
                <CardContent className="p-4">
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/395f5497-d826-4c75-b4d5-6744a3d55507.png"
                      alt="Real-time GPS Tracking Interface"
                      className="w-full h-auto rounded-lg shadow-md"
                    />
                    <Badge className="absolute top-2 left-2 bg-green-600 text-white text-xs">
                      Live Tracking
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-semibold text-gpscop-dark mb-2">Live Location</h3>
                    <p className="text-sm text-gray-600">
                      Real-time tracking with speed monitoring, route history, and detailed analytics
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* App Features */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <Smartphone className="w-8 h-8 text-gpscop-primary" />
                <h3 className="text-2xl font-bold text-gpscop-dark">App Features</h3>
              </div>
              
              <div className="space-y-6">
                {appFeatures.map((feature, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-gpscop-light rounded-xl hover:shadow-md transition-shadow">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gpscop-primary rounded-full flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gpscop-dark mb-2">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Download CTA */}
            <div className="bg-gradient-to-r from-gpscop-primary to-gpscop-secondary p-6 rounded-2xl text-white text-center">
              <h4 className="text-xl font-bold mb-2">Download GPSCop App</h4>
              <p className="text-white/90 mb-4">Available for Android & iOS</p>
              <div className="flex gap-3 justify-center">
                <Badge className="bg-white/20 text-white px-4 py-2">Play Store</Badge>
                <Badge className="bg-white/20 text-white px-4 py-2">App Store</Badge>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppSection;
