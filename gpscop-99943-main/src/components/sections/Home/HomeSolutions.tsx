import React from 'react';

const HomeSolutions = () => {
  const solutions = [
    {
      title: "Access Control",
      description: "Monitor and control access to facilities, manage visitor logs, and enhance security protocols.",
      image: "/lovable-uploads/025e3bc3-d4eb-430b-8809-8bbe45a5a51a.png"
    },
    {
      title: "Visitor Management",
      description: "Streamline check-ins, track visitor movements, and maintain comprehensive visitor records.",
      image: "/lovable-uploads/0452a11b-84ce-41e6-972a-9ebf3613c4a2.png"
    },
    {
      title: "Intruder Alarms",
      description: "Real-time alerts and notifications for unauthorized access attempts and security breaches.",
      image: "/lovable-uploads/087216ab-6938-48dc-9fda-e1424b2180cc.png"
    },
    {
      title: "Video Transmission",
      description: "Live video streaming and recording capabilities for comprehensive surveillance coverage.",
      image: "/lovable-uploads/0df75d31-d925-4b46-b05a-1c848b25abd8.png"
    }
  ];

  return (
    <section className="py-24 dark:bg-black light:bg-white text-foreground relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold dark:text-white light:text-black mb-4 uppercase">
            Our Solutions
          </h2>
          <p className="text-lg md:text-xl dark:text-gray-300 light:text-black/70">
            Protect your people and property with a single, integrated solution.
          </p>
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden aspect-square rounded-lg transition-all duration-500 hover:scale-105 dark:bg-black light:bg-white border dark:border-white/10 light:border-black/10"
              style={{ 
                animation: `fade-in 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Image */}
              <img 
                src={solution.image} 
                alt={solution.title}
                className="w-full h-full object-cover"
              />
              
              {/* Title overlay (always visible) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 dark:bg-black light:bg-white">
                <h3 className="text-xl font-bold dark:text-white light:text-black uppercase">
                  {solution.title}
                </h3>
              </div>
              
              {/* Hover overlay with description */}
              <div className="absolute inset-0 dark:bg-black light:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold dark:text-white light:text-black mb-4 uppercase">
                    {solution.title}
                  </h3>
                  <p className="dark:text-gray-300 light:text-black/70 text-sm leading-relaxed">
                    {solution.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSolutions;
