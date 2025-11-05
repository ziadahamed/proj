import React from 'react';
import { Baby, PersonStanding, Dog, Car, ShoppingBag, Bell, UserRound } from 'lucide-react';
import { motion } from 'framer-motion';

const UseCases = () => {
  const useCases = [{
    icon: Baby,
    title: "Children",
    subtitle: "Ensure your child reaches school or returns home safely. If they leave the designated area, the app alerts you immediately. The SOS button lets them reach you during emergencies.",
    imageSrc: "/lovable-uploads/7129d391-b5f3-4757-b59f-9c7ebc988b77.png"
  }, {
    icon: PersonStanding,
    title: "Elderly Family Members",
    subtitle: "Care for elderly loved ones with Alzheimer’s or dementia. Get notified if they wander off, and call the device directly or listen in silently to assess the situation.",
    imageSrc: "/lovable-uploads/f6538e05-0bec-4c00-a56d-f463652712e5.png"
  }, {
    icon: Dog,
    title: "Pets",
    subtitle: "Track pets when they’re outdoors. If your dog runs beyond a virtual fence, you receive an instant alert. The lightweight design makes it comfortable on any collar or harness.",
    imageSrc: "/lovable-uploads/f6a2fdd0-35c5-4828-9fd1-e30b0474d4df.png"
  }, {
    icon: Bell,
    title: "Autism & Special Needs",
    subtitle: "Children with autism often wander. GPSCop allows secure attachment to clothing or belts and offers immediate notification if the user strays from the expected route.",
    isPopular: true,
    imageSrc: "/lovable-uploads/ed508293-3822-4d11-9a06-c8c3f5647dcf.png"
  }, {
    icon: Car,
    title: "Vehicles",
    subtitle: "Place GPSCop discreetly inside or attach to vehicle compartments. It alerts you if movement is detected and tracks the route in real time.",
    imageSrc: "/lovable-uploads/b4fed7ed-c729-40f7-8189-6320d648c569.png"
  }, {
    icon: ShoppingBag,
    title: "Personal Belongings",
    subtitle: "Keep track of purses, jewelry boxes, luggage, or cash. Place GPSCop inside a pouch or compartment. In case of loss or theft, track the last known location.",
    imageSrc: "/lovable-uploads/7ea71493-be03-4c86-aa95-643fabfe794b.png"
  }, {
    icon: UserRound,
    title: "Women (Safety)",
    subtitle: "Women commuting alone, traveling, or walking in uncertain areas can carry GPSCop inside a purse, bag, or attach it discreetly to their outfit. In distress, they can trigger an SOS and allow trusted contacts to monitor their location.",
    imageSrc: "/lovable-uploads/8ff0277e-168f-40f7-8e34-13f2955c8588.png"
  }];

  return (
    <section id="use-cases" className="py-12 bg-white dark:bg-gpscop-gray">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center text-black dark:text-white">GPSCop: Track What Matters Most</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div 
              key={index} 
              className="bg-white dark:bg-gpscop-secondary rounded-lg shadow-md hover:shadow-lg transition-shadow border border-black/20 dark:border-gpscop-accent/30 flex flex-col"
              initial={{
                opacity: 0,
                y: 20
              }} 
              whileInView={{
                opacity: 1,
                y: 0
              }} 
              transition={{
                delay: index * 0.1
              }} 
              viewport={{
                once: true
              }}
            >
              <img 
                src={useCase.imageSrc} 
                alt={useCase.title} 
                className="w-full h-40 object-cover rounded-t-lg"
              />
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center mb-4">
                  <div className="bg-gpscop-accent/20 p-3 rounded-full mr-3">
                    <useCase.icon className="h-6 w-6 text-gpscop-accent" />
                  </div>
                  {useCase.isPopular && (
                    <span className="bg-gpscop-accent text-white text-xs py-1 px-2 rounded-full animate-[blink_3s_ease-in-out_infinite]">
                      Critical
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-xl mb-2 text-black dark:text-white">{useCase.title}</h3>
                <p className="text-black/70 dark:text-gray-400 flex-grow">{useCase.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
