
import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { ScrollArea } from '@/components/ui/scroll-area';

const ProductCards = () => {
  return (
    <section id="product-cards" className="py-12 bg-gpscop-gray">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gpscop-dark mb-4">
            GPSCop Universal Tracker
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The most advanced GPS tracker with ultimate precision and reliability. Perfect for everyone you care about.
          </p>
        </motion.div>

        {/* Horizontally Scrollable Product Display */}
        <ScrollArea className="w-full">
          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ProductCard />
          </motion.div>
        </ScrollArea>

        {/* Use Cases */}
        <motion.div 
          className="bg-white rounded-xl p-6 mt-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h4 className="font-semibold text-gpscop-dark mb-4 text-center">Perfect For:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-700">
            <div className="text-center p-3 bg-gpscop-light rounded-lg">
              <div className="font-semibold">Kids & Elderly</div>
              <div className="text-xs text-gray-600 mt-1">Safety First</div>
            </div>
            <div className="text-center p-3 bg-gpscop-light rounded-lg">
              <div className="font-semibold">Pet Tracking</div>
              <div className="text-xs text-gray-600 mt-1">Never Lose Them</div>
            </div>
            <div className="text-center p-3 bg-gpscop-light rounded-lg">
              <div className="font-semibold">Vehicle Security</div>
              <div className="text-xs text-gray-600 mt-1">Anti-Theft</div>
            </div>
            <div className="text-center p-3 bg-gpscop-light rounded-lg">
              <div className="font-semibold">Asset Protection</div>
              <div className="text-xs text-gray-600 mt-1">Business Use</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCards;
