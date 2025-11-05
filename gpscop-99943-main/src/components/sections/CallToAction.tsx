
import React from 'react';
import { Button } from "@/components/ui/button";
import { Shield, Map, Bell } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-20 bg-white text-gpscop-dark">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Keep Track of What Matters Most?</h2>
            <p className="text-lg mb-8 text-gray-600">
              Join thousands of satisfied customers who trust GPSCop for their GPS tracking needs. Our solutions provide peace of mind, security, and convenience.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <div className="mr-4 p-3 bg-gpscop-light rounded-full">
                  <Shield className="h-6 w-6 text-gpscop-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">30-Day Money-Back Guarantee</h3>
                  <p className="text-gray-600">Try any of our trackers risk-free for 30 days.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 p-3 bg-gpscop-light rounded-full">
                  <Map className="h-6 w-6 text-gpscop-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Real-Time GPS Updates</h3>
                  <p className="text-gray-600">Receive location updates every 10 seconds for precise tracking.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 p-3 bg-gpscop-light rounded-full">
                  <Bell className="h-6 w-6 text-gpscop-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Customizable Alert System</h3>
                  <p className="text-gray-600">Set up personalized notifications for movement, boundaries, and more.</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-base py-6 px-8">
                Shop Trackers
              </Button>
              <Button className="bg-gpscop-primary text-white hover:bg-gpscop-primary/90 text-base py-6 px-8">
                Contact Sales
              </Button>
            </div>
          </div>
          
          <div className="lg:text-right flex justify-center">
            <div className="relative w-full max-w-xl">
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-gpscop-accent/20 rounded-full"></div>
              <div className="absolute -bottom-12 -right-12 w-56 h-56 bg-gpscop-primary/10 rounded-full"></div>
              
              <img 
                src="/lovable-uploads/406b82ef-7539-409a-bb55-b4501c076733.png" 
                alt="Person protecting family with hands" 
                className="relative rounded-xl shadow-xl w-full h-auto object-cover z-10 max-h-[550px]"
              />
              
              <div className="absolute bottom-8 left-8 right-8 bg-gpscop-primary/10 backdrop-blur-md p-6 rounded-lg z-20">
                <p className="text-gpscop-dark font-medium text-lg">
                  "Since using GPSCop, I feel so much safer knowing I can check on my family anytime. Highly recommend!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
