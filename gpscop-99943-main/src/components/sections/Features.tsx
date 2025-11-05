import React from 'react';
import FeatureCard from '../ui/FeatureCard';
import { MapPin, Bell, Battery, Wifi, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Features = () => {
  const features = [
    {
      icon: MapPin,
      title: "Real-Time Tracking",
      description: "Monitor location updates in real-time with high precision GPS technology."
    },
    {
      icon: Bell,
      title: "Instant Alerts",
      description: "Receive immediate notifications for movements, SOS signals, and geofence breaches."
    },
    {
      icon: Battery,
      title: "Extended Battery Life",
      description: "Up to 7 days of battery life with power-saving modes for longer operation."
    },
    {
      icon: Wifi,
      title: "Multiple Networks",
      description: "Connects via GPS, LTE, Wi-Fi, and Bluetooth for comprehensive coverage."
    },
    {
      icon: Clock,
      title: "Location History",
      description: "Review detailed history with timestamps and travel paths for up to 90 days."
    }
  ];

  const scrollToFooterContactForm = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="features" className="py-16 bg-gradient-to-br from-gpscop-primary to-gpscop-dark text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced Tracking Features</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Our GPS tracking solutions come packed with powerful features designed to provide security, convenience, and peace of mind.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button 
            className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-lg py-6 px-8"
            onClick={scrollToFooterContactForm}
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;
