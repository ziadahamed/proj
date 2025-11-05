
import React from 'react';
import { BellRing, Users, Smartphone } from 'lucide-react';
import { Button } from "@/components/ui/button";

const AppFeatures = () => {
  return (
    <section className="py-16 bg-white dark:bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-gpscop-dark mb-4">Application Details</h2>
          <p className="text-lg text-black/80 dark:text-gray-600 max-w-2xl mx-auto">
            Track and monitor from anywhere with our powerful mobile applications available for both Android and iOS devices.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/lovable-uploads/f2abd5e4-320e-40c1-93b5-74add88f913d.png" 
              alt="GPSCop mobile application showing pet tracking features"
              className="rounded-lg shadow-lg w-full max-w-[280px] md:max-w-[240px] mx-auto" 
            />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-black dark:text-gpscop-dark mb-6">Powerful Features in Your Pocket</h3>
            
            <div className="space-y-6">
              <div className="flex">
                <div className="bg-gpscop-light p-3 rounded-full mr-4">
                  <BellRing className="h-6 w-6 text-gpscop-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-black dark:text-gpscop-dark mb-1">Real-time Alerts</h4>
                  <p className="text-black/80 dark:text-gray-600">Get instant notifications when trackers leave designated safe zones.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="bg-gpscop-light p-3 rounded-full mr-4">
                  <Smartphone className="h-6 w-6 text-gpscop-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-black dark:text-gpscop-dark mb-1">Multiple Device Management</h4>
                  <p className="text-black/80 dark:text-gray-600">Track and manage all your GPSCop devices from a single dashboard.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="bg-gpscop-light p-3 rounded-full mr-4">
                  <Users className="h-6 w-6 text-gpscop-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-black dark:text-gpscop-dark mb-1">Family Sharing</h4>
                  <p className="text-black/80 dark:text-gray-600">Share access with family members for collaborative monitoring.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#" className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-6 py-3 hover:bg-gray-50 transition-colors">
                <img src="https://developer.apple.com/app-store/marketing/guidelines/images/badge-download-on-the-app-store.svg" alt="Download on the App Store" className="h-8" />
              </a>
              <a href="#" className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-6 py-3 hover:bg-gray-50 transition-colors">
                <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" className="h-8" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppFeatures;
