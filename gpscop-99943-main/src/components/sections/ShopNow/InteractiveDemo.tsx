
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RotateCcw, Smartphone, MapPin, Bell, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const InteractiveDemo = () => {
  const [selectedColor, setSelectedColor] = useState('black');
  const [rotationAngle, setRotationAngle] = useState(0);

  const colors = [
    { name: 'black', color: '#1a1a1a', label: 'Midnight Black' },
    { name: 'white', color: '#ffffff', label: 'Pearl White' },
    { name: 'blue', color: '#2155a2', label: 'Ocean Blue' }
  ];

  const appFeatures = [
    {
      icon: MapPin,
      title: "Real-time Location",
      description: "See exact location on interactive map with street-level accuracy"
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Instant notifications for geo-fence exits, SOS, and low battery"
    },
    {
      icon: Activity,
      title: "Activity Tracking",
      description: "Monitor movement patterns, routes taken, and daily activity"
    }
  ];

  const handleRotate = () => {
    setRotationAngle(prev => prev + 90);
  };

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
            Interactive Product Demo
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the tracker in 3D and see how our companion app makes tracking effortless and intuitive.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Product Viewer */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 bg-gradient-to-br from-gpscop-light to-white">
              <CardContent className="text-center space-y-6">
                <h3 className="text-xl font-bold text-gpscop-dark">3D Product Viewer</h3>
                
                {/* Product Image with Rotation */}
                <div className="relative mx-auto w-64 h-64 flex items-center justify-center">
                  <motion.div
                    animate={{ rotateY: rotationAngle }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="w-48 h-48"
                  >
                    <img 
                      src="/lovable-uploads/6fb14db6-f4ad-4f6e-9649-054178e75706.png"
                      alt="GPSCop Tracker 3D View"
                      className="w-full h-full object-contain drop-shadow-lg"
                      style={{ 
                        filter: selectedColor === 'white' ? 'brightness(1.2)' : 
                               selectedColor === 'blue' ? 'hue-rotate(200deg) saturate(1.5)' : 'none'
                      }}
                    />
                  </motion.div>
                </div>

                {/* Rotation Control */}
                <Button 
                  onClick={handleRotate}
                  variant="outline" 
                  className="border-gpscop-primary text-gpscop-primary hover:bg-gpscop-primary hover:text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Rotate 360°
                </Button>

                {/* Color Selector */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gpscop-dark">Available Colors:</h4>
                  <div className="flex justify-center gap-3">
                    {colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          selectedColor === color.name 
                            ? 'border-gpscop-primary scale-110' 
                            : 'border-gray-300 hover:border-gpscop-secondary'
                        }`}
                        style={{ backgroundColor: color.color }}
                        title={color.label}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">
                    Selected: {colors.find(c => c.name === selectedColor)?.label}
                  </p>
                </div>

                {/* Product Specs */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="font-semibold text-gpscop-dark">Dimensions</div>
                    <div className="text-gray-600">45×35×12 mm</div>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="font-semibold text-gpscop-dark">Weight</div>
                    <div className="text-gray-600">30 grams</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* App Interface Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Tabs defaultValue="dashboard" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="tracking">Live Track</TabsTrigger>
                <TabsTrigger value="alerts">Alerts</TabsTrigger>
              </TabsList>
              
              <TabsContent value="dashboard" className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gpscop-dark mb-4 flex items-center">
                      <Smartphone className="w-5 h-5 mr-2" />
                      App Dashboard
                    </h3>
                    <div className="bg-gradient-to-br from-gpscop-primary to-gpscop-secondary rounded-lg p-4 text-white mb-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">98%</div>
                          <div className="text-xs opacity-90">Battery Level</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">24/7</div>
                          <div className="text-xs opacity-90">Live Tracking</div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {appFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-gpscop-light rounded-lg">
                          <div className="w-10 h-10 bg-gpscop-primary rounded-full flex items-center justify-center">
                            <feature.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold text-gpscop-dark">{feature.title}</div>
                            <div className="text-sm text-gray-600">{feature.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="tracking" className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gpscop-dark mb-4">Live Tracking Interface</h3>
                    <div className="bg-gray-100 rounded-lg p-4 text-center">
                      <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg mb-4 flex items-center justify-center">
                        <div className="text-center">
                          <MapPin className="w-12 h-12 text-gpscop-primary mx-auto mb-2" />
                          <div className="font-semibold">Interactive Map View</div>
                          <div className="text-sm text-gray-600">Real-time location updates</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="bg-white rounded p-2">
                          <div className="font-semibold">Speed</div>
                          <div>0 km/h</div>
                        </div>
                        <div className="bg-white rounded p-2">
                          <div className="font-semibold">Accuracy</div>
                          <div>±3 meters</div>
                        </div>
                        <div className="bg-white rounded p-2">
                          <div className="font-semibold">Status</div>
                          <div className="text-green-600">Online</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="alerts" className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gpscop-dark mb-4">Smart Alerts</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <Bell className="w-5 h-5 text-red-600" />
                        <div>
                          <div className="font-semibold text-red-800">SOS Alert Triggered</div>
                          <div className="text-sm text-red-600">Emergency button pressed - 2 min ago</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <MapPin className="w-5 h-5 text-yellow-600" />
                        <div>
                          <div className="font-semibold text-yellow-800">Geo-fence Exit</div>
                          <div className="text-sm text-yellow-600">Left safe zone - 15 min ago</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <Activity className="w-5 h-5 text-blue-600" />
                        <div>
                          <div className="font-semibold text-blue-800">Daily Report</div>
                          <div className="text-sm text-blue-600">Activity summary ready</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;
