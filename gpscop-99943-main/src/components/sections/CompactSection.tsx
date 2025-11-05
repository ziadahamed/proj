
import React, { useEffect, useRef } from 'react';
import { Package, Backpack, ToyBrick, Car, Pocket, Briefcase } from 'lucide-react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { AspectRatio } from "@/components/ui/aspect-ratio";

// Helper to map icon names to components
const iconMap: { [key: string]: React.ElementType } = {
  Backpack,
  ToyBrick,
  Car,
  Pocket,
  Briefcase,
};

const CompactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 }); // Trigger when 20% is visible
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      // Optional: if you want it to reset if it scrolls out and back in (if once: false)
      // controls.start("hidden"); 
    }
  }, [isInView, controls]);

  const newUseCases = [
    {
      title: "In a Child's Backpack or School Bag",
      description: "Slide GPSCop into a side pocket, pencil case, or zip pouch.",
      idealFor: "School-aged children, outdoor activities",
      featuresSupported: "Zone exit alerts, SOS calls, route tracking",
      icon: "Backpack",
      imageSrc: "/lovable-uploads/bbff4d5b-e4f9-4c67-a025-b792f6774917.png",
      altText: "GPS tracker keychain, suitable for backpacks"
    },
    {
      title: "Inside a Purse, Handbag, Scrunchie or Laptop Bag",
      description: "Pop GPSCop into an inner pocket, zip pouch, or even a secret spot inside a scrunchie. If you really care about her safety, make sure GPSCop is part of her everyday essentials. (Scrunchie with zipper + GPSCop = best invisible safety duo.)",
      idealFor: "Women, commuters, travelers",
      featuresSupported: "Anti-theft monitoring, real-time alerts, and silent tracking.",
      icon: "Briefcase",
      imageSrc: "/lovable-uploads/087216ab-6938-48dc-9fda-e1424b2180cc.png",
      altText: "GPS tracker shown with a scrunchie"
    },
    {
      title: "Pet Collar Pocket",
      description: "Insert into a collar pocket.",
      idealFor: "Small to medium-sized pets",
      featuresSupported: "Live location, escape alerts, waterproof tracking",
      icon: "ToyBrick",
      imageSrc: "/lovable-uploads/9738c5bf-bd98-423c-b1c2-91267145326a.png", // Updated image
      altText: "Dog wearing GPS tracker on collar" // Updated alt text
    },
    {
      title: "In a Car's Glove Box or Under the Seat",
      description: "Discreetly placed inside the glove compartment, under mats, or inside dashboard spaces.",
      idealFor: "Cars, taxis, rental vehicles",
      featuresSupported: "Tamper alerts, motion detection, theft recovery",
      icon: "Car",
      imageSrc: "/lovable-uploads/60b98d0d-6ed8-4390-98b3-10138dffbf87.png",
      altText: "GPS tracker in car glove compartment"
    },
    {
      title: "Tucked in Pockets, Jackets, or Belt Pouches",
      description: "Carry GPSCop inside a coat pocket or waist pouch — no installation needed.",
      idealFor: "Seniors, kids, personal protection",
      featuresSupported: "Emergency SOS, caregiver notifications, real-time visibility",
      icon: "Pocket",
      imageSrc: "/lovable-uploads/2519e9a8-73d1-41bb-b7ab-5e4ae7b886c0.png",
      altText: "GPS tracker being placed in a pocket"
    },
    {
      title: "In Luggage or Valuables Case",
      description: "Place GPSCop inside suitcases, jewelry boxes, or equipment bags for discreet asset tracking.",
      idealFor: "Travel, storage, courier bags",
      icon: "Briefcase",
      imageSrc: "/lovable-uploads/0452a11b-84ce-41e6-972a-9ebf3613c4a2.png",
      altText: "GPS tracker being placed in luggage"
    }
  ];

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1 // Children will animate one by one
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section ref={sectionRef} className="py-16 bg-white dark:bg-gpscop-gray"> {/* Adjusted padding and background */}
      <motion.div
        className="container mx-auto px-4"
        variants={sectionVariants}
        initial="hidden"
        animate={controls}
      >
        <div className="text-center mb-12 md:mb-16"> {/* Increased bottom margin */}
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-gpscop-dark mb-4">
            Compact Enough to Go Anywhere
          </h2>
          <p className="text-lg text-black/80 dark:text-gray-700 max-w-3xl mx-auto">
            While GPSCop does not require dedicated mounting accessories, its ultra-compact, lightweight design makes it incredibly versatile. Whether tucked into a pocket or discreetly placed in a vehicle, it adapts seamlessly to your lifestyle — without the need for straps, clips, or loops.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {newUseCases.map((useCase, index) => {
            const IconComponent = iconMap[useCase.icon] || Package;
            return (
              <motion.div
                key={useCase.title + '-' + index} // Unique key
                variants={cardVariants}
                className="h-full" // Ensure motion.div takes full height for AspectRatio to work well if it was direct child
              >
                <AspectRatio 
                  ratio={4 / 5.5} // Adjusted aspect ratio for a slightly taller card
                  className="rounded-xl overflow-hidden shadow-xl group bg-gpscop-dark transition-all duration-300 ease-in-out hover:shadow-2xl"
                >
                  <img
                    src={useCase.imageSrc}
                    alt={useCase.altText || useCase.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gpscop-dark/90 via-gpscop-dark/70 to-transparent group-hover:from-gpscop-dark/95 transition-all duration-300"></div>
                  
                  <div className="relative p-4 sm:p-5 flex flex-col h-full text-white">
                    <div className="mt-auto space-y-2 sm:space-y-3"> {/* Container for text, pushed to bottom */}
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="flex-shrink-0 rounded-full bg-white/10 group-hover:bg-white/20 p-2 sm:p-2.5 inline-flex backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-all duration-300">
                          <IconComponent className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        </div>
                        <h4 className="text-base sm:text-lg font-semibold leading-tight drop-shadow-md">{useCase.title}</h4>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed drop-shadow-sm opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                        {useCase.description}
                      </p>
                      <div className="text-[11px] sm:text-xs space-y-0.5 opacity-80 group-hover:opacity-95 transition-opacity duration-300 pt-1">
                        <p><strong className="font-medium">Ideal for:</strong> {useCase.idealFor}</p>
                        {useCase.featuresSupported && <p><strong className="font-medium">Features:</strong> {useCase.featuresSupported}</p>}
                      </div>
                    </div>
                  </div>
                </AspectRatio>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 lg:mt-20 flex items-center justify-center p-6 bg-gpscop-accent/10 rounded-lg shadow-sm">
          <Package className="h-8 w-8 text-gpscop-accent mr-4 flex-shrink-0" />
          <p className="text-gpscop-accent font-medium text-lg md:text-xl text-center">
            No mounts. No wires. No hassle. Just drop it in and stay connected.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default CompactSection;
