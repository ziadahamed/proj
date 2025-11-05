
import React, { useState, useEffect } from 'react';
import ProductCard from '../../ui/ProductCard';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import productData from './ProductData'; // Corrected import name to match export

const ProductCarousel: React.FC = () => {
  const [api, setApi] = useState<any>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll functionality
  useEffect(() => {
    const autoScrollInterval = setInterval(() => {
      if (api && !isPaused) {
        api.scrollNext();
      }
    }, 3000); // Scroll every 3 seconds

    return () => clearInterval(autoScrollInterval);
  }, [api, isPaused]);

  return (
    <div className="relative px-2 sm:px-4 md:px-6 mb-12 md:mb-16 max-w-[90rem] mx-auto">
      <Carousel
        opts={{
          align: "start",
          slidesToScroll: 1,
          loop: true,
        }}
        className="w-full"
        setApi={setApi}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <CarouselContent className="-ml-2 sm:-ml-4 md:-ml-6">
          {productData.map((product, index) => (
            <CarouselItem key={index} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 p-2 sm:p-3 md:p-4">
              <ProductCard
                name={product.name}
                image={product.image}
                description={product.description}
                features={product.features}
                bestFor={product.bestFor}
                price={product.price}
                isPopular={product.isPopular}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 ml-2 sm:ml-0 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md hidden md:flex" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 mr-2 sm:mr-0 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md hidden md:flex" />
      </Carousel>
    </div>
  );
};

export default ProductCarousel;
