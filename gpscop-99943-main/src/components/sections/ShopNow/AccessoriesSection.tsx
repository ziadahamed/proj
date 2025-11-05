import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

const AccessoriesSection = () => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});

  const accessories = [
    {
      id: 'belt',
      name: 'Belt',
      price: 299,
      image: '/lovable-uploads/81e091fa-d8a7-4b27-987d-1fc3f4b00164.png',
      description: 'Comfortable and adjustable belt for secure wearing',
      isPopular: true
    },
    {
      id: 'zipper-scrunchies',
      name: 'Zipper Scrunchies',
      price: 149,
      image: '/lovable-uploads/23a603e7-24e9-4417-99db-ad3207d3abef.png',
      description: 'Stylish scrunchies with hidden zipper compartment',
      isPopular: false
    },
    {
      id: 'carabiner-clip',
      name: 'Carabiner Clip',
      price: 199,
      image: '/lovable-uploads/dff960f5-60bd-4317-b832-aa2aad45ff3d.png',
      description: 'Durable carabiner clip for secure attachment',
      isPopular: false
    },
    {
      id: 'watch-adapter',
      name: 'Watch Adapter',
      price: 349,
      image: '/lovable-uploads/b8811777-732b-4f4b-9c1f-6b24c695600d.png',
      description: 'Transform your GPSCop into a stylish watch',
      isPopular: true
    },
    {
      id: 'wrist-band',
      name: 'Wrist Band',
      price: 179,
      image: '/lovable-uploads/886a9e71-72cf-4e4b-bb1d-2d929cdb7b83.png',
      description: 'Comfortable wrist band for everyday wear',
      isPopular: false
    },
    {
      id: 'keychain',
      name: 'Keychain',
      price: 129,
      image: '/lovable-uploads/3c54c68d-4845-475c-b93a-54530482060c.png',
      description: 'Convenient keychain attachment for easy access',
      isPopular: true
    },
    {
      id: 'neckchain',
      name: 'Neckchain',
      price: 249,
      image: '/lovable-uploads/90c522b0-1c56-4a2d-8be8-ce3371c80507.png',
      description: 'Elegant neckchain for discreet wearing',
      isPopular: false
    },
    {
      id: 'ankle-band',
      name: 'Ankle Band',
      price: 199,
      image: '/lovable-uploads/f09627f2-8f6c-4618-a4cc-27e409eba88e.png',
      description: 'Secure ankle band for active lifestyles',
      isPopular: false
    },
    {
      id: 'upper-arm-band',
      name: 'Upper Arm Band',
      price: 229,
      image: '/lovable-uploads/3549c472-89ef-4ab6-bda7-1390bcb9c3a0.png',
      description: 'Comfortable upper arm band for fitness activities',
      isPopular: false
    },
    {
      id: 'pet-collar',
      name: 'Pet Collar',
      price: 399,
      image: '/lovable-uploads/18a8679b-16cf-4f2d-823a-60dc1ccb663a.png',
      description: 'Keep your pets safe with GPS tracking collar',
      isPopular: true
    },
    {
      id: 'gps-tracker-pouch',
      name: 'GPS Tracker Pouch',
      price: 279,
      image: '/lovable-uploads/886a9e71-72cf-4e4b-bb1d-2d929cdb7b83.png',
      description: 'Protective pouch for your GPS tracker',
      isPopular: false
    },
    {
      id: 'lanyard',
      name: 'Lanyard',
      price: 159,
      image: '/lovable-uploads/d110c6bf-3a9e-4dcb-a9f0-45e5ed1cb960.png',
      description: 'Professional lanyard for office or events',
      isPopular: false
    }
  ];

  const updateQuantity = (accessoryId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [accessoryId]: Math.max(0, (prev[accessoryId] || 0) + change)
    }));
  };

  const getQuantity = (accessoryId: string) => quantities[accessoryId] || 0;

  const getTotalItems = () => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  };

  const getTotalPrice = () => {
    return accessories.reduce((total, accessory) => {
      return total + (accessory.price * getQuantity(accessory.id));
    }, 0);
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
            Accessories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Complete your GPSCop setup with our premium accessories designed for comfort and style.
          </p>
        </motion.div>

        {/* Accessories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {accessories.map((accessory, index) => (
            <motion.div
              key={accessory.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-4">
                  {/* Product Image */}
                  <div className="relative mb-4">
                    <div className="aspect-square bg-white rounded-lg p-3 mb-3 group-hover:scale-105 transition-transform duration-300">
                      <img 
                        src={accessory.image} 
                        alt={accessory.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    
                    {accessory.isPopular && (
                      <Badge className="absolute top-2 right-2 bg-gpscop-accent text-white text-xs">
                        Popular
                      </Badge>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gpscop-dark text-lg mb-1">{accessory.name}</h3>
                      <p className="text-gray-600 text-sm">{accessory.description}</p>
                    </div>

                    <div className="text-xl font-bold text-gpscop-primary">
                      ₹{accessory.price}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0"
                          onClick={() => updateQuantity(accessory.id, -1)}
                          disabled={getQuantity(accessory.id) === 0}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        
                        <span className="w-8 text-center font-semibold">
                          {getQuantity(accessory.id)}
                        </span>
                        
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0"
                          onClick={() => updateQuantity(accessory.id, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <Button 
                      className="w-full bg-gpscop-primary hover:bg-gpscop-secondary text-white py-2 text-sm"
                      onClick={() => updateQuantity(accessory.id, 1)}
                    >
                      <ShoppingCart className="w-3 h-3 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Shopping Cart Summary */}
        {getTotalItems() > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Card className="bg-gpscop-primary text-white shadow-2xl">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{getTotalItems()}</div>
                    <div className="text-xs opacity-90">Items</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">₹{getTotalPrice()}</div>
                    <div className="text-xs opacity-90">Total</div>
                  </div>
                  <Button 
                    variant="secondary"
                    className="bg-white text-gpscop-primary hover:bg-gray-100"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Checkout
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AccessoriesSection;
