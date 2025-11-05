import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Monitor, Activity, Shield } from 'lucide-react';

const HomeRealTimeVisibility = () => {
  const scrollToContact = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden dark:bg-black/80 light:bg-white">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="/lovable-uploads/74dca3d0-592e-4339-a35c-fe67bf92d273.png"
              alt="Real-Time Visibility Dashboard"
              className="rounded-lg shadow-2xl w-full h-auto"
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold dark:text-foreground light:text-black mb-4 uppercase tracking-tight">
              Real-Time Visibility
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-gpscop-accent mb-6 font-semibold uppercase">
              Monitor Your Assets 24/7
            </p>
            <p className="text-base sm:text-lg dark:text-foreground/70 light:text-black/70 mb-8">
              Track fleets, assets, and workforce with precision. Advanced GPS tracking technology combined with AI-powered analytics for complete operational control.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gpscop-accent/20 rounded-lg">
                  <Monitor className="h-5 w-5 text-gpscop-accent" />
                </div>
                <div>
                  <h3 className="font-semibold dark:text-foreground light:text-black mb-1">Live Tracking</h3>
                  <p className="dark:text-foreground/60 light:text-black/60 text-sm">Monitor assets in real-time with instant location updates</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gpscop-accent/20 rounded-lg">
                  <Activity className="h-5 w-5 text-gpscop-accent" />
                </div>
                <div>
                  <h3 className="font-semibold dark:text-foreground light:text-black mb-1">AI Analytics</h3>
                  <p className="dark:text-foreground/60 light:text-black/60 text-sm">Advanced insights powered by artificial intelligence</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gpscop-accent/20 rounded-lg">
                  <Shield className="h-5 w-5 text-gpscop-accent" />
                </div>
                <div>
                  <h3 className="font-semibold dark:text-foreground light:text-black mb-1">Complete Control</h3>
                  <p className="dark:text-foreground/60 light:text-black/60 text-sm">Full operational oversight and management capabilities</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gpscop-accent hover:bg-gpscop-accent/80 text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg uppercase"
                asChild
              >
                <Link to="/b2c">Explore Solutions</Link>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-gpscop-accent text-gpscop-accent hover:bg-gpscop-accent hover:text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg uppercase"
                onClick={scrollToContact}
              >
                Get a Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeRealTimeVisibility;
