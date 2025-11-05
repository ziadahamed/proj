
import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const ShopHero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById('product-cards');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-gpscop-primary via-gpscop-secondary to-gpscop-dark min-h-screen flex items-center overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gpscop-accent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Enhanced */}
          <motion.div 
            className="text-white space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Enhanced Trust Badge */}
            <div className="flex items-center gap-3 mb-6 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 w-fit">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-white font-bold text-sm">Trusted by 10,000+ families</span>
            </div>
            
            {/* Enhanced Main Heading */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Track What <span className="text-gpscop-accent">Matters.</span>
                <br />
                <span className="bg-gradient-to-r from-white to-gpscop-accent bg-clip-text text-transparent">
                  Shop Smart.
                </span>
              </h1>
              
              <p className="text-xl text-white/90 max-w-lg leading-relaxed mb-8">
                The most advanced GPS tracker with ultimate precision and reliability. Perfect for everyone you care about.
              </p>
            </div>
            
            {/* Enhanced Price Display */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 w-fit">
              <div className="text-center">
                <div className="text-sm text-white/70 mb-2">Starting at</div>
                <div className="text-4xl font-bold text-gpscop-accent mb-2">₹2,995</div>
                <div className="text-sm text-white/80 line-through">₹3,999</div>
              </div>
            </div>
            
            {/* Enhanced CTA Button */}
            <div className="pt-4">
              <Button 
                size="lg" 
                className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white font-bold px-10 py-6 text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 rounded-2xl"
                onClick={scrollToProducts}
              >
                <ShoppingCart className="mr-3 h-6 w-6" />
                Shop Now - ₹2,995
              </Button>
            </div>
          </motion.div>

          {/* Right Content - Enhanced Product Display */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Enhanced Main Product Image */}
            <div className="relative z-10 text-center">
              <div className="relative inline-block">
                <img 
                  src="/lovable-uploads/6fb14db6-f4ad-4f6e-9649-054178e75706.png"
                  alt="GPSCop GPS Tracker"
                  className="w-full max-w-sm mx-auto transform hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                />
                
                {/* Enhanced Glowing effect */}
                <div className="absolute inset-0 bg-gpscop-accent/30 rounded-full blur-3xl scale-75 animate-pulse"></div>
              </div>
              
              {/* Enhanced Floating features */}
              <motion.div 
                className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 text-gpscop-dark shadow-2xl border border-white/20"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="text-sm font-bold text-green-600">✓ Real-time</div>
                <div className="text-xs">GPS Tracking</div>
              </motion.div>
              
              <motion.div 
                className="absolute bottom-8 -left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 text-gpscop-dark shadow-2xl border border-white/20"
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
              >
                <div className="text-sm font-bold text-red-600">SOS</div>
                <div className="text-xs">Emergency Alert</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ShopHero;
