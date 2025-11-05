
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Download, Shield, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const TrustProof = () => {
  const testimonials = [
    {
      name: "Priya S.",
      role: "Mother of 2",
      content: "The peace of mind this tracker gives me is priceless. My daughter's safety is my priority, and GPSCop delivers.",
      rating: 5,
      avatar: "/lovable-uploads/933228de-4a8b-4e0c-9925-eb6e288f3143.png",
      location: "Mumbai"
    },
    {
      name: "Rajesh K.",
      role: "Pet Owner",
      content: "My Golden Retriever escaped during Diwali fireworks. Found him in 15 minutes thanks to real-time tracking!",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      location: "Bangalore"
    },
    {
      name: "Anjali M.",
      role: "Working Professional",
      content: "Compact design, long battery life, and accurate tracking. Everything I needed for my daily commute safety.",
      rating: 4,
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
      location: "Delhi"
    }
  ];

  const trustFeatures = [
    {
      icon: Shield,
      title: "Certified Safe",
      description: "CE, FCC & RoHS certified"
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Best GPS Tracker 2024"
    },
    {
      icon: Download,
      title: "Free App",
      description: "iOS & Android compatible"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Trust Badges */}
        <motion.div 
          className="flex justify-center items-center gap-8 mb-12 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {trustFeatures.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 text-gpscop-dark">
              <div className="w-12 h-12 bg-gpscop-light rounded-full flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-gpscop-primary" />
              </div>
              <div>
                <div className="font-semibold">{feature.title}</div>
                <div className="text-sm text-gray-600">{feature.description}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Main Rating Display */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-8 w-8 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-3xl font-bold text-gpscop-dark ml-2">4.8/5</span>
          </div>
          <p className="text-lg text-gray-600 mb-2">Based on 1,000+ verified customer reviews</p>
          <p className="text-sm text-gray-500">★★★★★ 834 reviews | ★★★★☆ 156 reviews | ★★★☆☆ 10 reviews</p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-center text-gpscop-dark mb-8">
            What Our Customers Say
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <div className="font-semibold text-gpscop-dark">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                      <div className="text-xs text-gray-500">{testimonial.location}</div>
                    </div>
                  </div>
                  
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 italic text-sm">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Download Brochure Section */}
        <motion.div 
          className="bg-gpscop-light rounded-xl p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-xl font-bold text-gpscop-dark mb-4">
            Need More Technical Details?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Download our comprehensive product brochure with detailed specifications, 
            use cases, and technical documentation.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Button variant="outline" className="border-gpscop-primary text-gpscop-primary hover:bg-gpscop-primary hover:text-white">
              <Download className="w-4 h-4 mr-2" />
              Product Brochure (PDF)
            </Button>
            <Button variant="outline" className="border-gpscop-primary text-gpscop-primary hover:bg-gpscop-primary hover:text-white">
              <Download className="w-4 h-4 mr-2" />
              Technical Specs (PDF)
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustProof;
