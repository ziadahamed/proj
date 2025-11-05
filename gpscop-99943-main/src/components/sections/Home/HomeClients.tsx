
import React from 'react';

const HomeClients = () => {
  // Using placeholder logos - user can replace with actual client logos
  const clients = [
    { name: 'Client 1', logo: '/lovable-uploads/placeholder-logo.png' },
    { name: 'Client 2', logo: '/lovable-uploads/placeholder-logo.png' },
    { name: 'Client 3', logo: '/lovable-uploads/placeholder-logo.png' },
    { name: 'Client 4', logo: '/lovable-uploads/placeholder-logo.png' },
    { name: 'Client 5', logo: '/lovable-uploads/placeholder-logo.png' },
    { name: 'Client 6', logo: '/lovable-uploads/placeholder-logo.png' },
  ];

  return (
    <section className="py-32 bg-white dark:bg-black/80 text-foreground relative overflow-hidden">
      
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold dark:text-white light:text-black mb-8 uppercase">
            Our Clients
          </h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-transparent via-gpscop-accent to-transparent mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl dark:text-gray-300 light:text-black/80 max-w-4xl mx-auto leading-relaxed mb-8">
            GPSCop serves enterprises, logistics firms, and government sectors across the <span className="text-gpscop-accent font-semibold">Middle East, Africa, and Asia</span>.
          </p>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gpscop-accent mb-6">Our clients trust GPSCop for:</h3>
            <div className="grid md:grid-cols-2 gap-4 text-lg dark:text-gray-300 light:text-black/70">
              <div className="flex items-start gap-3">
                <span className="text-gpscop-accent">✓</span>
                <span>Real-time visibility of assets and fleets</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gpscop-accent">✓</span>
                <span>Cost reduction and efficiency</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gpscop-accent">✓</span>
                <span>Enhanced compliance and safety</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gpscop-accent">✓</span>
                <span>End-to-end hardware + software integration</span>
              </div>
            </div>
            <p className="text-lg dark:text-gray-400 light:text-black/70 mt-8">
              Join hundreds of forward-thinking organizations optimizing their operations with GPSCop.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10 items-center max-w-7xl mx-auto">
          {clients.map((client, index) => (
            <div 
              key={index}
              className="group flex items-center justify-center p-8 dark:bg-gradient-to-br dark:from-gpscop-secondary dark:to-black light:bg-white border-2 border-gpscop-accent/30 rounded-2xl hover:shadow-2xl hover:shadow-gpscop-accent/50 transition-all duration-500 grayscale hover:grayscale-0 hover:scale-110 hover:border-gpscop-accent relative overflow-hidden min-h-[140px]"
            >
              {/* Hover background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-gpscop-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <img 
                src={client.logo} 
                alt={client.name}
                className="max-h-20 w-auto object-contain relative z-10"
                onError={(e) => {
                  // Fallback to placeholder text if image fails
                  (e.target as HTMLImageElement).style.display = 'none';
                  const parent = (e.target as HTMLImageElement).parentElement;
                  if (parent && !parent.querySelector('.client-name')) {
                    const span = document.createElement('span');
                    span.className = 'client-name text-gray-400 font-semibold text-base group-hover:text-gpscop-accent transition-colors';
                    span.textContent = client.name;
                    parent.appendChild(span);
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeClients;
