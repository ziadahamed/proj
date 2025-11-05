
import React, { useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Play, RotateCcw, Image, Award, Package } from 'lucide-react';

const ProductMediaCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      type: 'image',
      icon: Image,
      content: (
        <div className="aspect-square bg-gradient-to-br from-gpscop-light to-white rounded-xl p-6 group-hover:scale-105 transition-transform duration-300">
          <img 
            src="/lovable-uploads/6fb14db6-f4ad-4f6e-9649-054178e75706.png" 
            alt="GPSCop Universal Tracker"
            className="w-full h-full object-contain"
          />
        </div>
      )
    },
    {
      type: '360',
      icon: RotateCcw,
      content: (
        <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-6 flex flex-col items-center justify-center">
          <RotateCcw className="w-12 h-12 text-gpscop-primary mb-4 animate-spin" />
          <div className="text-center">
            <div className="font-semibold text-gpscop-dark">360° Interactive View</div>
            <div className="text-sm text-gray-600 mt-1">Rotate to explore</div>
          </div>
        </div>
      )
    },
    {
      type: 'video',
      icon: Play,
      content: (
        <div className="aspect-square bg-gradient-to-br from-red-50 to-pink-100 rounded-xl p-6 flex flex-col items-center justify-center relative">
          <div className="absolute inset-0 bg-black/10 rounded-xl"></div>
          <Play className="w-16 h-16 text-gpscop-primary mb-4 z-10" />
          <div className="text-center z-10">
            <div className="font-semibold text-gpscop-dark">Product Demo</div>
            <div className="text-sm text-gray-600 mt-1">See it in action</div>
          </div>
        </div>
      )
    },
    {
      type: 'features',
      icon: Award,
      content: (
        <div className="aspect-square bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-4">
          <div className="h-full flex flex-col">
            <div className="text-center mb-3">
              <Award className="w-8 h-8 text-gpscop-primary mx-auto mb-2" />
              <div className="font-semibold text-gpscop-dark text-sm">Key Features</div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs flex-1">
              <div className="bg-white rounded p-2 text-center">
                <div className="font-semibold">7-10 Days</div>
                <div className="text-gray-600">Battery</div>
              </div>
              <div className="bg-white rounded p-2 text-center">
                <div className="font-semibold">IP67</div>
                <div className="text-gray-600">Waterproof</div>
              </div>
              <div className="bg-white rounded p-2 text-center">
                <div className="font-semibold">30g</div>
                <div className="text-gray-600">Ultra Light</div>
              </div>
              <div className="bg-white rounded p-2 text-center">
                <div className="font-semibold">SOS</div>
                <div className="text-gray-600">Emergency</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      type: 'unboxing',
      icon: Package,
      content: (
        <div className="aspect-square bg-gradient-to-br from-purple-50 to-violet-100 rounded-xl p-6 flex flex-col items-center justify-center relative">
          <div className="absolute inset-0 bg-black/10 rounded-xl"></div>
          <Package className="w-16 h-16 text-gpscop-primary mb-4 z-10" />
          <div className="text-center z-10">
            <div className="font-semibold text-gpscop-dark">Unboxing Experience</div>
            <div className="text-sm text-gray-600 mt-1">What's in the box</div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="mb-4">
      <Carousel className="w-full">
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative">
                {slide.content}
                <Badge className="absolute top-2 left-2 bg-white/90 text-gpscop-primary">
                  <slide.icon className="w-3 h-3 mr-1" />
                </Badge>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
      
      {/* Slide indicators */}
      <div className="flex justify-center gap-1 mt-3">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentSlide ? 'bg-gpscop-primary' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductMediaCarousel;
