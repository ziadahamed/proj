import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionWave from '@/components/layout/SectionWave';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, Truck, ThermometerSun, MapPin, Car, BarChart3, Globe, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const B2B = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index') || '0');
          setVisibleCards(prev => [...new Set([...prev, index])]);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '50px'
    });

    cardRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const solutions = [{
    title: "GPS Fleet Tracking System",
    image: "/lovable-uploads/796d66af-cdee-4a97-8e45-ced1ef7ecae5.png",
    description: "A reliable fleet tracking system is essential for businesses looking to improve fleet efficiency, reduce risks, and enhance security. This GPS-based solution provides real-time location updates, enabling constant visibility and better control over vehicle movement and usage.",
    benefits: ["Live GPS Tracking: Monitor vehicles in real-time for better route management and response.", "Driver Behavior Monitoring: Identify speeding, harsh braking, and idling to promote safer, more efficient driving.", "Geofencing & Alerts: Set virtual zones and receive instant notifications for unauthorized movements.", "Maintenance Reminders: Track vehicle service needs automatically to prevent breakdowns and reduce costs.", "Anti-Theft Features: Receive alerts and remotely disable vehicles if unauthorized use is detected.", "Performance Reports: Access detailed reports to analyze fleet performance, fuel use, and downtime."],
    conclusion: "This system offers a complete solution for managing commercial fleets, ensuring accountability, reducing operational losses, and improving service delivery. It is especially effective for companies that rely on vehicle-based operations and need to monitor assets, enforce compliance, and drive productivity."
  }, {
    title: "Fuel Management System",
    image: "/lovable-uploads/40bbbb7e-99e9-4481-a01d-92ee75a4e3b8.png",
    description: "A Fuel Management System is a comprehensive solution designed to enhance fuel management, improve operational efficiency, and reduce costs for businesses operating vehicle fleets or fuel-dependent equipment. By integrating advanced sensors and real-time data analytics, it offers precise tracking and control over fuel usage.",
    benefits: ["Real-Time Fuel Level Monitoring: Continuously tracks fuel levels, providing instant alerts for sudden drops, which may indicate theft or leaks.", "Fuel Consumption Analysis: Offers detailed insights into fuel usage patterns, helping identify inefficiencies and optimize consumption.", "Theft Prevention: Detects unauthorized fuel usage or siphoning, enabling prompt action to prevent losses.", "Maintenance Scheduling: Monitors fuel-related data to predict maintenance needs, reducing unexpected downtimes and extending equipment lifespan.", "Operational Efficiency: Analyzes driver behavior and route efficiency, promoting fuel-saving practices and reducing operational costs.", "Compliance and Reporting: Generates accurate reports for regulatory compliance and internal audits, ensuring transparency and accountability."],
    conclusion: "Implementing such a system empowers businesses to make informed decisions, enhance fuel efficiency, and achieve significant cost savings while promoting sustainable operations."
  }, {
    title: "School Bus GPS Tracking System",
    image: "/lovable-uploads/f81e7dbe-03d0-4af0-99b1-baf95c79e687.png",
    description: "A School Bus tracking system provides real-time monitoring and management of school transportation to enhance safety, communication, and operational efficiency. By integrating GPS and RFID technology, the system enables accurate tracking of school buses and student attendance.",
    benefits: ["Live Location Updates – Tracks vehicles in real-time to ensure punctual routes.", "Smart Alerts – Sends instant status updates to authorized guardians and staff.", "RFID Tagging – Registers entry and exit of children for improved safety.", "Route Deviation Alerts – Identifies unauthorized detours for quick action.", "Secure Access Control – Restricts data to verified users for privacy.", "Trip History Reports – Logs daily travel records to assist in audits, planning, and parent communication."],
    conclusion: "Overall, this solution helps educational institutions ensure safer transit for students, strengthen communication with parents, and streamline operational workflows, promoting a more efficient and transparent student transportation experience."
  }, {
    title: "Asset Monitoring System",
    image: "/lovable-uploads/4a157ed9-bede-4973-86b1-66bd9b01096d.png",
    description: "Asset Monitoring System offers a secure and efficient way to monitor and manage all kind of assets, enhancing both safety and operational control. By utilizing advanced GPS technology and real-time monitoring, the system provides continuous visibility of asset locations and status.",
    benefits: ["Real-Time GPS Tracking: Continuous location monitoring enables quick detection of unauthorized movement or theft attempts.", "Tamper Detection: Sensors alert security teams instantly if physical tampering or unauthorized access is detected.", "Battery Backup: Ensures uninterrupted monitoring during power outages, maintaining system reliability.", "Movement Alerts: Sends immediate notifications if an asset is moved without approval, helping prevent theft and vandalism.", "Data Encryption: Protects sensitive information with secure data transmission protocols.", "Regulatory Compliance: Designed to meet industry standards and cybersecurity requirements, supporting institutional adherence to regulations."],
    conclusion: "This tracking solution strengthens asset protection, streamlines management processes, and supports compliance efforts, making it a vital tool for modern financial operations."
  }, {
    title: "Field Employee Tracking System",
    image: "/lovable-uploads/74c4729c-a3d9-45df-9b84-c3cfda49f544.png",
    description: "This system offers real-time visibility into Field employee's location, attendance, and activities, helping businesses improve productivity, accountability, and safety.",
    benefits: ["Live Location Tracking: Uses GPS and GSM to monitor employee movement, ensuring accurate oversight.", "Geofencing Alerts: Sets virtual boundaries and notifies managers of entry or exit, ensuring zone adherence and site security.", "Activity Monitoring: Logs time spent and tasks completed for better performance evaluation and resource planning.", "Mobile & Web Access: Easy-to-use platforms provide remote access to tracking and reporting tools.", "Operational Efficiency: Reduces manual tracking and streamlines administrative tasks.", "Data-Driven Insights: Enables informed decisions through detailed analytics on employee behavior and productivity."],
    conclusion: "This system helps organizations manage their workforce more effectively by combining automation, location tracking, and performance monitoring into a unified platform."
  }, {
    title: "Cold Chain Monitoring System",
    image: "/lovable-uploads/194feeec-500a-4b37-b388-0a06aad993bd.png",
    description: "The system provides real-time oversight of temperature-sensitive assets, ensuring safety, compliance, and operational efficiency across industries such as logistics, healthcare, and food services.",
    benefits: ["Real-Time Monitoring: Continuously tracks temperature variations, enabling immediate detection of anomalies and swift corrective actions.", "Automated Alerts: Sends instant notifications via SMS, email, or app when temperatures deviate from set thresholds, reducing the risk of spoilage or equipment failure.", "Data Logging and Reporting: Maintains comprehensive records for compliance with industry standards and facilitates trend analysis for informed decision-making.", "Remote Accessibility: Offers cloud-based platforms and mobile applications for monitoring and managing temperature data from any location.", "Integration Capabilities: Supports seamless integration with existing systems and equipment, enhancing scalability and flexibility.", "Energy Efficiency: Optimizes HVAC and refrigeration systems based on real-time data, leading to reduced energy consumption and operational costs."],
    conclusion: "Implementing such a system enhances asset protection, ensures regulatory compliance, and promotes efficient resource management."
  }, {
    title: "Smart Bin Monitoring Solution",
    image: "/lovable-uploads/b02a34f6-7a52-4579-9319-006290e3a4b7.png",
    description: "A Smart Bin Monitoring Solution utilizes IoT technologies to enhance the efficiency, transparency, and sustainability of waste collection and disposal processes.",
    benefits: ["Real-Time Bin Monitoring: Ultrasonic sensors measure fill levels, enabling timely collections and preventing overflows.", "RFID Integration: Ensures accurate identification and tracking of bins, reducing missed pickups and enhancing accountability.", "GPS-Enabled Vehicle Tracking: Monitors garbage collection vehicles in real-time, optimizing routes and improving operational efficiency.", "Interactive Mapping: Provides street-level views and detailed bin locations, facilitating effective planning and management.", "Automated Alerts: Notifies administrators of anomalies in collection schedules or vehicle performance, allowing prompt corrective actions.", "Comprehensive Reporting: Generates customizable reports on vehicle movements, bin statuses, and collection metrics, supporting data-driven decision-making."],
    conclusion: "Implementing such a system leads to reduced operational costs, improved service quality, and enhanced environmental compliance by streamlining waste management operations."
  }];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gpscop-dark py-6 relative overflow-hidden min-h-[85vh]">
          {/* Enhanced Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-gpscop-accent rounded-full blur-2xl"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
              {/* Left Content */}
              <motion.div className="text-white space-y-6" initial={{
              opacity: 0,
              x: -50
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.8
            }}>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                  Smart GPS Solutions
                  <span className="block text-gpscop-accent">For Everything That Moves</span>
                </h1>
                <p className="text-lg text-white/90 leading-relaxed max-w-lg">
                  Track vehicles, assets, people, fuel, bins, and more — all in one intelligent platform. GPSCop empowers enterprises with real-time visibility, predictive insights, and automated alerts across operations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white font-semibold px-8 py-4 text-base shadow-xl hover:shadow-2xl transition-all duration-300">Contact Us</Button>
                  <Button size="lg" variant="outline" className="border-white text-gpscop-primary bg-white hover:bg-gpscop-primary hover:text-white hover:border-white px-8 py-4 text-base transition-all duration-300">See It in Action</Button>
                </div>
                <div className="flex items-center gap-6 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    <span>Trusted Security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    <span>Smart Analytics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <span>Scalable Across Industries</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Content - Image */}
              <motion.div className="relative" initial={{
              opacity: 0,
              scale: 1.1
            }} animate={{
              opacity: 1,
              scale: 1
            }} transition={{
              duration: 1,
              ease: "easeOut"
            }}>
                <div className="relative">
                  <img src="/lovable-uploads/6fb14db6-f4ad-4f6e-9649-054178e75706.png" alt="GPS Fleet Tracking Dashboard" className="w-full max-w-lg mx-auto transform hover:scale-105 transition-transform duration-500 drop-shadow-2xl" />
                   {/* Floating elements */}
                  
                  
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Wave Separator */}
        <SectionWave />

        {/* Solutions Section */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gpscop-primary mb-4">
                Our B2B Solutions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive GPS tracking and IoT solutions designed to streamline your business operations.
              </p>
            </div>
            
            <div className="space-y-12">
              {solutions.map((solution, index) => {
              const leftFeatures = solution.benefits.slice(0, Math.ceil(solution.benefits.length / 2));
              const rightFeatures = solution.benefits.slice(Math.ceil(solution.benefits.length / 2));
              return <motion.div key={index} ref={el => cardRefs.current[index] = el} data-index={index} className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-700 ease-out ${visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{
                transitionDelay: visibleCards.includes(index) ? `${index * 150}ms` : '0ms'
              }} initial={{
                scale: 0.95,
                opacity: 0
              }} whileInView={{
                scale: 1,
                opacity: 1
              }} transition={{
                duration: 0.6,
                delay: index * 0.1
              }} viewport={{
                once: true
              }}>
                    <div className="grid lg:grid-cols-12 gap-0 min-h-[500px]">
                      {/* Left Features */}
                      <div className={`lg:col-span-3 ${index % 2 === 0 ? 'bg-gpscop-light' : 'bg-blue-50'} p-6 flex flex-col justify-center space-y-4`}>
                        {leftFeatures.map((feature, featureIndex) => <motion.div key={featureIndex} className="bg-white rounded-lg p-3 shadow-sm border-l-4 border-gpscop-accent" initial={{
                      opacity: 0,
                      x: -20
                    }} whileInView={{
                      opacity: 1,
                      x: 0
                    }} transition={{
                      duration: 0.4,
                      delay: featureIndex * 0.1
                    }} viewport={{
                      once: true
                    }}>
                            <p className="text-sm text-gray-700 leading-tight font-medium">
                              {feature}
                            </p>
                          </motion.div>)}
                      </div>

                      {/* Center Image with Overlay */}
                      <div className="lg:col-span-6 relative overflow-hidden">
                        <motion.img src={solution.image} alt={solution.title} className="w-full h-full object-cover" initial={{
                      scale: 1.1
                    }} whileInView={{
                      scale: 1
                    }} transition={{
                      duration: 0.8
                    }} viewport={{
                      once: true
                    }} />
                        
                        {/* Gradient Overlay with Title at Top */}
                        <div className="absolute inset-0 bg-gradient-to-t from-gpscop-primary/90 via-transparent to-gpscop-primary/60">
                          {/* Title at Top */}
                          <motion.div className="absolute top-6 left-6 right-6 text-center" initial={{
                        opacity: 0,
                        y: -20
                      }} whileInView={{
                        opacity: 1,
                        y: 0
                      }} transition={{
                        duration: 0.6,
                        delay: 0.2
                      }} viewport={{
                        once: true
                      }}>
                            <h3 className="text-2xl font-bold text-white">{solution.title}</h3>
                          </motion.div>
                          
                          {/* Description at Bottom-Center */}
                          <motion.div className="absolute bottom-6 left-6 right-6 text-center" initial={{
                        opacity: 0,
                        y: 30
                      }} whileInView={{
                        opacity: 1,
                        y: 0
                      }} transition={{
                        duration: 0.6,
                        delay: 0.3
                      }} viewport={{
                        once: true
                      }}>
                            <p className="text-sm leading-relaxed text-white/95 font-medium">
                              {solution.description}
                            </p>
                          </motion.div>
                        </div>
                      </div>

                      {/* Right Features */}
                      <div className={`lg:col-span-3 ${index % 2 === 0 ? 'bg-gpscop-light' : 'bg-blue-50'} p-6 flex flex-col justify-center space-y-4`}>
                        {rightFeatures.map((feature, featureIndex) => <motion.div key={featureIndex} className="bg-white rounded-lg p-3 shadow-sm border-r-4 border-gpscop-accent" initial={{
                      opacity: 0,
                      x: 20
                    }} whileInView={{
                      opacity: 1,
                      x: 0
                    }} transition={{
                      duration: 0.4,
                      delay: featureIndex * 0.1
                    }} viewport={{
                      once: true
                    }}>
                            <p className="text-sm text-gray-700 leading-tight font-medium">
                              {feature}
                            </p>
                          </motion.div>)}
                      </div>
                    </div>
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gpscop-gray py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gpscop-primary mb-6">
              Need Something Else?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              We can build it for you. Click here to view possible applications.
            </p>
            <Link to="/new-solutions">
              <Button size="lg" className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-lg px-8 py-4 group">
                View Possible Applications
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default B2B;
