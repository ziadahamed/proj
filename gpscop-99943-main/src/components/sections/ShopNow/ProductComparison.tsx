
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductComparison = () => {
  const [selectedProducts, setSelectedProducts] = useState([0, 1]);

  const products = [
    {
      name: "GPSCop Pro",
      price: "₹2,999",
      image: "/lovable-uploads/6fb14db6-f4ad-4f6e-9649-054178e75706.png",
      isPopular: true,
      features: {
        battery: "7-10 days",
        range: "Unlimited",
        waterproof: "IP67",
        weight: "30g",
        sosButton: true,
        geofencing: true,
        voiceCall: true,
        activityMonitor: false,
        magneticMount: false
      }
    },
    {
      name: "GPSCop Pet",
      price: "₹2,999",
      image: "/lovable-uploads/324df0a4-a5c7-42bb-96a6-8ea2925779b2.png",
      isPopular: false,
      features: {
        battery: "7-10 days",
        range: "Unlimited",
        waterproof: "IP68",
        weight: "25g",
        sosButton: false,
        geofencing: true,
        voiceCall: false,
        activityMonitor: true,
        magneticMount: false
      }
    },
    {
      name: "GPSCop Vehicle",
      price: "₹2,999",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80",
      isPopular: false,
      features: {
        battery: "10-14 days",
        range: "Unlimited",
        waterproof: "IP65",
        weight: "45g",
        sosButton: false,
        geofencing: true,
        voiceCall: false,
        activityMonitor: false,
        magneticMount: true
      }
    },
    {
      name: "GPSCop Asset",
      price: "₹2,999",
      image: "/lovable-uploads/c25f5499-0540-408d-a4f2-f918b1106833.png",
      isPopular: false,
      features: {
        battery: "7-10 days",
        range: "Unlimited",
        waterproof: "IP66",
        weight: "35g",
        sosButton: false,
        geofencing: true,
        voiceCall: false,
        activityMonitor: false,
        magneticMount: false
      }
    }
  ];

  const comparisonFeatures = [
    { key: 'battery', label: 'Battery Life' },
    { key: 'range', label: 'Tracking Range' },
    { key: 'waterproof', label: 'Waterproof Rating' },
    { key: 'weight', label: 'Weight' },
    { key: 'sosButton', label: 'SOS Emergency Button' },
    { key: 'geofencing', label: 'Geo-fencing Alerts' },
    { key: 'voiceCall', label: 'Two-way Voice Call' },
    { key: 'activityMonitor', label: 'Activity Monitoring' },
    { key: 'magneticMount', label: 'Magnetic Mount' }
  ];

  const handleProductSelect = (index: number, position: 0 | 1) => {
    const newSelection = [...selectedProducts];
    newSelection[position] = index;
    setSelectedProducts(newSelection);
  };

  const renderFeatureValue = (product: any, featureKey: string) => {
    const value = product.features[featureKey];
    
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-green-600" />
      ) : (
        <X className="w-5 h-5 text-red-500" />
      );
    }
    
    return <span className="font-medium">{value}</span>;
  };

  return (
    <section className="py-16 bg-gpscop-gray">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gpscop-dark mb-4">
            Compare Our Trackers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the perfect tracker for your specific needs. Compare features, specifications, and capabilities side by side.
          </p>
        </motion.div>

        {/* Product Selector */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[0, 1].map((position) => (
              <Card key={position} className="p-4">
                <h3 className="font-semibold mb-4 text-gpscop-dark">
                  Select Product {position + 1}:
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {products.map((product, index) => (
                    <Button
                      key={index}
                      variant={selectedProducts[position] === index ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleProductSelect(index, position as 0 | 1)}
                      className={`text-xs ${selectedProducts[position] === index ? 'bg-gpscop-primary' : ''}`}
                    >
                      {product.name}
                    </Button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="overflow-hidden">
            <CardHeader className="bg-gpscop-primary text-white">
              <CardTitle className="text-center text-xl">Feature Comparison</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-4 font-semibold text-gpscop-dark">Features</th>
                      {selectedProducts.map((productIndex, position) => (
                        <th key={position} className="text-center p-4 min-w-[200px]">
                          <div className="space-y-2">
                            <div className="relative">
                              <img 
                                src={products[productIndex].image} 
                                alt={products[productIndex].name}
                                className="w-16 h-16 object-contain mx-auto rounded-lg bg-white shadow-sm"
                              />
                              {products[productIndex].isPopular && (
                                <div className="absolute -top-2 -right-2">
                                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                </div>
                              )}
                            </div>
                            <div className="font-semibold text-gpscop-dark">
                              {products[productIndex].name}
                            </div>
                            <div className="text-lg font-bold text-gpscop-primary">
                              {products[productIndex].price}
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((feature, index) => (
                      <tr key={feature.key} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-4 font-medium text-gpscop-dark border-r">
                          {feature.label}
                        </td>
                        {selectedProducts.map((productIndex, position) => (
                          <td key={position} className="p-4 text-center">
                            {renderFeatureValue(products[productIndex], feature.key)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Action Buttons */}
              <div className="p-6 bg-gray-50 border-t">
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedProducts.map((productIndex, position) => (
                    <Button 
                      key={position}
                      className="w-full bg-gpscop-primary hover:bg-gpscop-secondary text-white font-semibold py-3"
                    >
                      Add {products[productIndex].name} to Cart
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductComparison;
