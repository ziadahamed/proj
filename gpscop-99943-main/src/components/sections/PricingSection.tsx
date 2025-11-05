
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from 'lucide-react';

const PricingSection = () => {
  const plans = [
    {
      title: "Individual Plan",
      price: "Rs. 2999/-",
      description: "Includes one GPSCop device with full access to app features and bundled accessories. Suitable for individual or single-use needs.",
      features: [], // Specific features for this plan, if any
    },
    {
      title: "Family Plan",
      price: "Starting at Rs. 2,999 for the first device",
      priceDetail: "Rs. 50 off each additional device",
      description: "Includes three GPSCop devices, bundled accessories, and shared access via the family dashboard. Ideal for tracking multiple people or items simultaneously.",
      features: [],
    },
    {
      title: "Bulk Orders",
      price: "Custom Pricing",
      description: "For larger orders or organizational needs, get in touch with us directly for pricing and support.",
      features: [],
    },
  ];

  const commonFeatures = [
    "Built-in 4G eSIM",
    "Android, iOS, and Web App access",
    "Customer support and software updates",
  ];

  const scrollToFooterContactForm = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-16 bg-white dark:bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-gpscop-dark mb-4">Plans and Pricing</h2>
          <p className="text-lg text-black/80 dark:text-gray-600 max-w-2xl mx-auto">
            Choose the plan that best fits your needs. All plans come packed with features to ensure your peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <Card key={index} className="flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="bg-gpscop-light p-6 rounded-t-lg">
                <CardTitle className="text-2xl font-bold text-gpscop-accent">{plan.title}</CardTitle>
                <CardDescription className="text-xl font-semibold text-black dark:text-gpscop-dark pt-1">
                  {plan.price}
                  {plan.priceDetail && <span className="block text-sm font-normal text-black/80 dark:text-gray-600">{plan.priceDetail}</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-black/80 dark:text-gray-700 mb-6">{plan.description}</p>
                  {/* Specific plan features can be listed here if needed */}
                </div>
                {plan.title === "Bulk Orders" ? (
                  <Button 
                    onClick={scrollToFooterContactForm} 
                    className="w-full mt-4 bg-gpscop-accent hover:bg-gpscop-accent/90 text-white"
                  >
                    Contact Us
                  </Button>
                ) : (
                   <Button 
                    onClick={scrollToFooterContactForm} 
                    className="w-full mt-4 bg-gpscop-accent hover:bg-gpscop-accent/90 text-white"
                  >
                    Order Now
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-semibold text-black dark:text-gpscop-dark mb-6">All plans include:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {commonFeatures.map((feature, index) => (
              <div key={index} className="flex items-center justify-center sm:justify-start p-3 bg-white dark:bg-gpscop-gray rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0" />
                <span className="text-black/80 dark:text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center">
           <Button 
            size="lg"
            onClick={scrollToFooterContactForm} 
            className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-lg py-6 px-10"
          >
            Order Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
