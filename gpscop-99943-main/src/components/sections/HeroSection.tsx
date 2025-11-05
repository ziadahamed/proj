
import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Map, Shield, Clock, Car, Heart, Bell, Smartphone, Signal } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

const HeroSection = () => {
  const [api, setApi] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (api && !isPaused) {
        api.scrollNext();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [api, isPaused]);

  useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const slideData = [
    {
      title: "A GPS Tracker for Every Home",
      subtitle: "Be it your car, bike, kids, pets, or jewelry box—track your valuables seamlessly anytime anywhere.",
      image: "/lovable-uploads/74dca3d0-592e-4339-a35c-fe67bf92d273.png",
      imageAlt: "GPSCop tracker with connections to various trackable items like children, jewelry, motorcycle, car, elderly, and worried people",
      inImageText: "Made in India",
      features: [
        { icon: <Map className="h-5 w-5 text-gpscop-primary" />, text: "Tiny but mighty" },
        { icon: <Shield className="h-5 w-5 text-gpscop-primary" />, text: "Tracks like a hawk" },
        { icon: <Clock className="h-5 w-5 text-gpscop-primary" />, text: "7-10 Days Battery Life" },
      ]
    },
    {
      title: "One Tracker. Endless Peace of Mind.",
      subtitle: "Inside this little square lives serious tech: LTE-M, GNSS, emergency alerts, precision sensors — all working to protect the people and things you love.",
      image: "/lovable-uploads/4cf1ce99-bb85-4827-b972-8e9f41b23a02.png",
      imageAlt: "Exploded view of GPS tracker showing internal components",
      inImageText: "India's smallest GPS tracking device",
      features: [
        { icon: <Shield className="h-5 w-5 text-gpscop-primary" />, text: "No weird wires" },
        { icon: <Shield className="h-5 w-5 text-gpscop-primary" />, text: "Strong Security" },
        { icon: <Shield className="h-5 w-5 text-gpscop-primary" />, text: "Featherlight, fits anywhere" }
      ]
    },
    {
      title: "Protecting Your Vehicle, Anytime, Anywhere",
      subtitle: "You shouldn't have to play detective when your scooter, cycle, or car gets moved.",
      image: "/lovable-uploads/e149e978-c0e6-46d4-b617-44006c8acdfb.png",
      imageAlt: "Motorcycles and car on a scenic road with GPSCop tracker overlay",
      inImageText: "Location accuracy",
      features: [
        { icon: <Bell className="h-5 w-5 text-gpscop-primary" />, text: "Tamper alerts" },
        { icon: <Car className="h-5 w-5 text-gpscop-primary" />, text: "Movement detection" },
        { icon: <Map className="h-5 w-5 text-gpscop-primary" />, text: "Live location" }
      ]
    },
    {
      title: "Empowering Safety and Independence for Autism Kids",
      subtitle: "If you're a parent to a child with autism, you know: wandering is real. We built GPSCop for that moment — when they slip away, and your heart drops.",
      image: "/lovable-uploads/e44bb759-3a54-40c4-9c1e-cc9cb6cc5e85.png",
      imageAlt: "Child with autism wearing GPSCop tracker playing outdoors",
      inImageText: "Long Battery Life",
      features: [
        { icon: <Map className="h-5 w-5 text-gpscop-primary" />, text: "Boundary alerts" },
        { icon: <Heart className="h-5 w-5 text-gpscop-primary" />, text: "SOS button" }
      ]
    },
    {
      title: "Keep Your Furry Friends Safe and Sound",
      subtitle: "GPSCop keeps your pets findable, whether they're chasing a squirrel or lost after fireworks.",
      image: "/lovable-uploads/4205bdb6-ad62-4b67-a7f3-26ed3d8a24c2.png",
      imageAlt: "Person with an orange cat and dog wearing GPS trackers on their collars",
      inImageText: "Waterproof Design",
      features: [
        { icon: <Smartphone className="h-5 w-5 text-gpscop-primary" />, text: "Mobile Application" },
        { icon: <Bell className="h-5 w-5 text-gpscop-primary" />, text: "Safety fence exit alerts" }
      ]
    }
  ];

  const scrollToFooterContactForm = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-20 pb-8 md:py-20 bg-gradient-to-br from-white via-white to-white dark:from-white dark:via-gpscop-light dark:to-blue-50">
      <div className="container mx-auto px-6">
        <Carousel
          setApi={setApi}
          className="w-full"
          opts={{
            loop: true,
            align: "start",
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <CarouselContent>
            {slideData.map((slide, index) => (
              <CarouselItem key={index} className="w-full">
                <div className="flex flex-col lg:flex-row items-center gap-8 justify-between min-h-[60vh] py-4">
                  <div className="lg:w-1/2 lg:pr-6 mb-6 lg:mb-0 animate-fade-in">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black dark:text-gpscop-dark mb-6 leading-tight">
                      {slide.title.includes("One Tracker") ? (
                        <>One Tracker. <span className="text-gpscop-accent">Endless Peace of Mind.</span></>
                      ) : slide.title.includes("A GPS Tracker") ? (
                        <>A GPS Tracker for <span className="text-gpscop-accent">Every Home</span></>
                      ) : (
                        slide.title
                      )}
                    </h1>
                    <p className="text-lg text-black/80 dark:text-gray-700 mb-8 max-w-lg">
                      {slide.subtitle}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button 
                        className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-base py-6 px-8"
                        onClick={scrollToFooterContactForm}
                      >
                        View Trackers
                      </Button>
                      {/* "View Solutions" button removed */}
                    </div>
                    
                    {slide.features && (
                      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {slide.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center">
                            <div className="mr-2 bg-white dark:bg-white p-2 rounded-full shadow-sm">
                              {feature.icon}
                            </div>
                            <span className="font-medium text-black dark:text-gpscop-dark">{feature.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="lg:w-1/2 relative animate-slide-in">
                    <div className="relative mx-auto">
                      <div className="absolute -top-5 -left-5 w-32 h-32 bg-gpscop-accent/20 rounded-full"></div>
                      <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gpscop-primary/10 rounded-full"></div>
                      
                      <div className="relative bg-white rounded-xl shadow-lg overflow-hidden max-w-lg mx-auto">
                        {/* Image with gradient overlay */}
                        <div className="relative">
                          <img 
                            src={slide.image} 
                            alt={slide.imageAlt} 
                            className="w-full h-auto object-cover aspect-[4/3]"
                          />
                          {/* Gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-gpscop-primary/60 to-transparent"></div>
                          
                          {/* Add the specific text in white inside each slide image */}
                          <div className="absolute bottom-4 left-4 font-semibold text-white text-lg">
                            {slide.inImageText}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          <div className="flex justify-center gap-2 mt-2">
            <CarouselPrevious className="relative static left-0 right-auto translate-y-0 bg-white/50 backdrop-blur-sm text-gpscop-primary hover:bg-gpscop-primary hover:text-white" />
            
            <div className="flex items-center justify-center gap-2 mx-4">
              {slideData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    current === index ? "bg-gpscop-primary scale-125" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            
            <CarouselNext className="relative static right-0 left-auto translate-y-0 bg-white/50 backdrop-blur-sm text-gpscop-primary hover:bg-gpscop-primary hover:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default HeroSection;
