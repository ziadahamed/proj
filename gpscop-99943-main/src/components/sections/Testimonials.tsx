
import React from 'react';
import TestimonialCard from '../ui/TestimonialCard';
import ScrollReveal from '@/components/effects/ScrollReveal';

const Testimonials = () => {
  const testimonials = [
    {
      name: "MOHAMMAD ABOU SALEH",
      role: "Project Manager",
      content: "GPSCop stands out as one of the most reliable GPS tracking service providers. After more than four years of experience with their solutions, I can confidently commend their responsive customer support and consistent service quality.",
      company: "AVERDA",
      rating: 5
    },
    {
      name: "AHAMED MOSTAFA",
      role: "Project Manager",
      content: "The GPS tracking systems have significantly enhanced our operational efficiency, simplified compliance management, and delivered valuable data insights — making them a true strategic partner for Attejarat.",
      company: "TEJARAT",
      rating: 5
    },
    {
      name: "ALJAZIRAH RENT A CAR",
      role: "As Sulimaniyah, Riyadh",
      content: "The Fleet Management System has optimized our fleet performance and maintenance processes, resulting in smoother rental operations and improved profitability for Aljazirah Rent a Car.",
      company: "ALJAZIRAH",
      rating: 5
    },
    {
      name: "ICT TEAM",
      role: "King Khaled International Airport",
      content: "We are thoroughly impressed with the Vehicle Tracking System and GPSCop's fleet management platforms, which have greatly strengthened our ground operations, improving both efficiency and turnaround time.",
      company: "RIYADH AIRPORT",
      rating: 5
    },
    {
      name: "AYMAN ISMAIL",
      role: "Project Manager",
      content: "The service quality has been exceptional, and while it already meets high standards, we see great potential for even more innovation through feature enhancements.",
      company: "ZAHRAN",
      rating: 5
    },
    {
      name: "MOBISERVE",
      role: "Telecom and Energy Services, Riyadh",
      content: "We are extremely satisfied with GPSCop's tracking solutions and their dedicated customer service — from consultation to ongoing support. We highly recommend GPSCop for businesses seeking to improve fleet management.",
      company: "MOBISERVE",
      rating: 5
    },
    {
      name: "TAWAL",
      role: "Al-Thumama Road, Al-Sahafa District",
      content: "The Battery Tracking System has played a key role in improving battery security and theft response, ensuring uninterrupted telecommunication network uptime and reducing downtime costs.",
      company: "TAWAL",
      rating: 5
    },
    {
      name: "AHMED YASSEN",
      role: "Tabuk Municipality",
      content: "With the Waste Management and Workforce Tracking Systems, our waste collection and field operations have been greatly optimized. Real-time crew tracking now enables efficient route planning.",
      company: "TABUK",
      rating: 5
    }
  ];
  return (
    <section id="testimonials" className="py-20 relative">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Client <span className="text-gpscop-accent">Testimonials</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Trusted by leading organizations across the Middle East
            </p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 0.05}>
              <TestimonialCard 
                name={testimonial.name} 
                role={testimonial.role} 
                content={testimonial.content} 
                company={testimonial.company}
                rating={testimonial.rating} 
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
