
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, RotateCcw, Play, Award, Package, Eye } from 'lucide-react';
import ProductMediaCarousel from './ProductMediaCarousel';

const ProductCard = () => {
  const product = {
    name: "GPSCop Universal Tracker",
    description: "Complete GPS Tracking Solution for Kids, Adults, Pets & Vehicles with real-time location monitoring, SOS emergency alerts, and geo-fencing capabilities.",
    price: "₹2,995",
    originalPrice: "₹3,999",
    rating: 4.8,
    reviews: 678,
    features: [
      "Battery: 7-10 days",
      "Range: Unlimited (Global)",
      "Waterproof: IP67",
      "Weight: 30g",
      "SOS Emergency Button",
      "Geo-fencing Alerts"
    ]
  };

  const interactiveFeatures = [
    { icon: Eye, title: "Interactive View", color: "bg-blue-500" },
    { icon: RotateCcw, title: "360° View", color: "bg-green-500" },
    { icon: Play, title: "Product Demo", color: "bg-red-500" },
    { icon: Award, title: "Key Features", color: "bg-purple-500" },
    { icon: Package, title: "Unboxing Video", color: "bg-orange-500" }
  ];

  return (
    <Card className="w-full max-w-6xl mx-auto hover:shadow-2xl transition-all duration-300 border-2 border-gpscop-light">
      <CardContent className="p-0">
        {/* Enhanced Horizontal Layout */}
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Left Side - Enhanced Product Image with Interactive Features */}
          <div className="relative bg-gradient-to-br from-gpscop-light via-white to-blue-50 p-8">
            <div className="space-y-6">
              {/* Product Media Carousel */}
              <ProductMediaCarousel />
              
              {/* Interactive Feature Buttons */}
              <div className="grid grid-cols-2 gap-3">
                {interactiveFeatures.map((feature, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className={`${feature.color} text-white border-none hover:opacity-90 transition-all duration-300 hover:scale-105`}
                  >
                    <feature.icon className="w-4 h-4 mr-2" />
                    {feature.title}
                  </Button>
                ))}
              </div>
              
              {/* Enhanced Badge */}
              <Badge className="absolute top-4 right-4 bg-gradient-to-r from-gpscop-accent to-gpscop-secondary text-white shadow-lg">
                Premium Quality
              </Badge>
            </div>
          </div>

          {/* Right Side - Enhanced Product Details */}
          <div className="p-8 flex flex-col justify-center bg-gradient-to-br from-white to-gpscop-light/30">
            <div className="space-y-6">
              {/* Enhanced Product Badge */}
              <div className="flex gap-2">
                <Badge className="bg-gradient-to-r from-gpscop-accent to-gpscop-secondary text-white">
                  Universal Solution
                </Badge>
                <Badge variant="outline" className="border-green-500 text-green-600">
                  ✓ In Stock
                </Badge>
              </div>
              
              {/* Enhanced Product Name */}
              <h1 className="text-3xl lg:text-4xl font-bold text-gpscop-dark leading-tight">
                {product.name}
              </h1>
              
              {/* Enhanced Star Ratings */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-6 w-6 ${
                        i < Math.floor(product.rating) 
                          ? 'text-yellow-400 fill-yellow-400' 
                          : i < product.rating 
                          ? 'text-yellow-400 fill-yellow-400/50' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-xl font-bold text-gpscop-dark">
                  {product.rating}
                </span>
                <span className="text-gray-600 font-medium">
                  ({product.reviews} reviews)
                </span>
              </div>

              {/* Enhanced Product Description */}
              <p className="text-lg text-gray-700 leading-relaxed bg-white p-4 rounded-xl shadow-sm">
                {product.description}
              </p>

              {/* Enhanced Pricing */}
              <div className="bg-gradient-to-r from-gpscop-primary to-gpscop-secondary p-6 rounded-xl text-white shadow-lg">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-4xl font-bold">
                    {product.price}
                  </span>
                  <span className="text-xl text-white/70 line-through">
                    {product.originalPrice}
                  </span>
                </div>
                <Badge className="bg-white/20 text-white border-white/30">
                  Save ₹{parseInt(product.originalPrice.slice(1).replace(',', '')) - parseInt(product.price.slice(1).replace(',', ''))} Today!
                </Badge>
              </div>

              {/* Enhanced Key Features */}
              <div className="grid grid-cols-2 gap-3">
                {product.features.slice(0, 6).map((feature, index) => (
                  <div key={index} className="text-sm text-gray-700 bg-white rounded-xl p-4 shadow-sm border border-gpscop-light/30 hover:shadow-md transition-shadow">
                    <span className="font-semibold text-green-600">✓</span> {feature}
                  </div>
                ))}
              </div>

              {/* Enhanced Add to Cart Button */}
              <Button 
                className="w-full bg-gradient-to-r from-gpscop-accent to-gpscop-secondary hover:from-gpscop-secondary hover:to-gpscop-accent text-white font-bold py-6 text-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                size="lg"
              >
                <ShoppingCart className="w-6 h-6 mr-3" />
                Add to Cart - {product.price}
              </Button>

              {/* Enhanced Stock Status */}
              <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
                <p className="text-green-700 font-bold text-lg">
                  ✓ In Stock - Free Shipping Nationwide
                </p>
                <p className="text-green-600 text-sm">
                  Ships within 24 hours • 30-day money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
