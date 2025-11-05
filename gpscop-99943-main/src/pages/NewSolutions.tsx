
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionWave from '@/components/layout/SectionWave';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Lightbulb, Settings, Users, Mail, Truck, MapPin, Shield, Smartphone, BarChart, Clock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NewSolutions = () => {
  const solutions = [
    {
      title: "Livestock Movement & Health Monitoring",
      description: "A smart solution to track livestock movement and health in real-time, ensuring animal safety, productivity, and reduced manual oversight.",
      features: [
        "GPS Tracking – Real-time location updates help monitor livestock across large or open areas",
        "Geo-fencing – Alerts are triggered when animals stray outside predefined boundaries",
        "Health Sensors – Vitals like temperature and heart rate are continuously monitored",
        "Behavior Monitoring – Detects changes in activity to flag potential illness early",
        "Anti-Theft Measures – Location data helps quickly recover lost or stolen animals"
      ],
      useCases: [
        "Government-operated dairy zones for monitoring livestock in high-yield milk production districts",
        "Large private dairy farms managing hundreds of cattle for commercial milk and meat production",
        "State agriculture & animal husbandry departments overseeing rural animal health schemes"
      ],
      icon: <Users className="w-6 h-6" />,
      image: "/lovable-uploads/livestock-monitoring.png"
    },
    {
      title: "Mobile Sales Force Territory Validation",
      description: "Helps organizations verify sales reps' territory coverage and improve accountability through real-time tracking and visit validation.",
      features: [
        "GPS Monitoring – Tracks real-time location to confirm territory visits",
        "Route Mapping – Logs all routes covered for route optimization",
        "Activity Reports – Summarizes the number and duration of visits daily",
        "Misreporting Control – Prevents falsified claims of client interactions",
        "Visit Scheduling – Helps plan efficient daily visit routines",
        "Instant Feedback – Enables real-time notes and client feedback logging"
      ],
      useCases: [
        "FMCG distribution networks ensuring rural and semi-urban retailer coverage",
        "Pharmaceutical companies tracking medical reps visiting clinics and pharmacies",
        "B2B field sales teams in the manufacturing or industrial equipment sectors are validating client interactions"
      ],
      icon: <MapPin className="w-6 h-6" />,
      image: "/lovable-uploads/sales-force-tracking.png"
    },
    {
      title: "Greenhouse Monitoring System",
      description: "An automated system to maintain optimal conditions inside greenhouses for maximum crop health, yield, and resource efficiency.",
      features: [
        "Temperature Control – Regulates indoor climate with automated sensors",
        "Humidity Management – Ensures optimal moisture levels for plant health",
        "Light Regulation – Controls artificial lighting based on crop needs",
        "Condition Alerts – Notifies instantly when environmental variables go out of range",
        "Resource Efficiency – Minimizes water and power usage through automation",
        "Remote Access – View and adjust settings from anywhere using a mobile device"
      ],
      useCases: [
        "Agri-tech companies managing temperature-sensitive horticulture and floriculture units",
        "Export-focused farms cultivating high-value crops like bell peppers or strawberries",
        "Research institutions or universities conducting controlled-environment plant studies"
      ],
      icon: <Settings className="w-6 h-6" />,
      image: "/lovable-uploads/greenhouse-monitoring.png"
    },
    {
      title: "Level Monitoring System",
      description: "Provides real-time visibility into fluid or material levels in tanks and containers, improving operational efficiency and safety.",
      features: [
        "Ultrasonic/Radar Sensing – Delivers accurate level readings for solids and liquids",
        "Threshold Alerts – Sends notifications for high or low-level warnings",
        "Inventory Forecasting – Predicts refill or empty times to reduce downtime",
        "Maintenance-Free – Non-contact sensors reduce wear and tear",
        "Remote Monitoring – View level status and history via cloud dashboard",
        "Data Logging – Enables trend analysis and audit reports"
      ],
      useCases: [
        "Fuel management at telecom towers or backup generators in remote sites",
        "Water tank monitoring in smart cities and municipal supply systems",
        "Raw material tracking in bulk storage silos at food or chemical processing plants"
      ],
      icon: <BarChart className="w-6 h-6" />,
      image: "/lovable-uploads/level-monitoring.png"
    },
    {
      title: "Mobile Asset Monitoring System",
      description: "A portable tracking system that provides real-time insights for mobile assets, vehicles, or field equipment.",
      features: [
        "Live GPS Tracking – Displays exact location and movement of mobile assets",
        "Battery Operated – Supports long-lasting use without wired power",
        "Cellular Connectivity – Works on LTE or NB-IoT for wide-area coverage",
        "Parameter Monitoring – Tracks speed, temperature, or custom metrics",
        "Multi-Device Access – Compatible with mobile and web dashboards",
        "Instant Alerts – Notifies for route deviations, halts, or anomalies"
      ],
      useCases: [
        "Mobile healthcare vans in government rural outreach or CSR programs",
        "Election campaign vehicles or mobile billboards managed by marketing agencies",
        "Construction firms tracking heavy equipment deployed at different work sites"
      ],
      icon: <Truck className="w-6 h-6" />,
      image: "/lovable-uploads/mobile-asset-monitoring.png"
    },
    {
      title: "Power Monitoring System",
      description: "Tracks electricity usage, detects anomalies, and improves energy efficiency across facilities or equipment.",
      features: [
        "Energy Usage Tracking – Measures load across machines, floors, or panels",
        "Anomaly Detection – Identifies power surges, imbalances, and phase failures",
        "Predictive Maintenance – Flags faulty systems before breakdowns",
        "Cost Optimization – Reduces energy bills by identifying wastage",
        "Real-Time Monitoring – Offers mobile and cloud-based data access",
        "Sustainability Support – Assists with carbon footprint audits"
      ],
      useCases: [
        "Industrial manufacturing plants monitoring machinery power usage",
        "Cold storage and logistics hubs ensuring stable power for temperature-sensitive goods",
        "Commercial office buildings optimizing power consumption and preventing overloads"
      ],
      icon: <Lightbulb className="w-6 h-6" />,
      image: "/lovable-uploads/power-monitoring.png"
    },
    {
      title: "RFID-Based Tracking System",
      description: "A reliable, automated system to identify and track assets, inventory, or personnel using radio frequency tags.",
      features: [
        "Real-Time Inventory – Scans bulk items instantly for quick stock audits",
        "Asset Location Logs – Records movement history of tagged items",
        "Secure Access Control – Enables door access via RFID-based ID tags",
        "Attendance Automation – Tracks employee or student presence accurately",
        "Audit Trail Generation – Provides traceability for compliance checks",
        "No Line-of-Sight Needed – Scans tags without direct visibility"
      ],
      useCases: [
        "Large retail warehouses managing high-throughput inventory and logistics",
        "Hospitals or diagnostic labs tracking critical equipment and medicine inventory",
        "Educational institutions or corporate campuses automating access control and attendance"
      ],
      icon: <Shield className="w-6 h-6" />,
      image: "/lovable-uploads/rfid-tracking.png"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section - Reduced Height */}
        <section className="bg-gpscop-dark py-8 relative overflow-hidden h-[70vh] flex items-center">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
              {/* Left Content */}
              <motion.div 
                className="text-white space-y-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                  We Build Custom GPS Tracking
                  <span className="block text-gpscop-accent">Solutions for You</span>
                </h1>
                
                <p className="text-base text-white/90 leading-relaxed max-w-lg">
                  <span className="font-semibold">Fully Customizable</span> · <span className="font-semibold">Scalable</span> · <span className="font-semibold">Built to Solve Real Operational Challenges</span>
                </p>
                
                {/* Feature Bullets */}
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gpscop-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Live GPS Monitoring</strong> – Real-time location tracking for assets, people, and vehicles</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-gpscop-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Geo-Fencing & Alerts</strong> – Boundary-based notifications for movement or breaches</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Settings className="w-4 h-4 text-gpscop-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Sensor Integration</strong> – Health, environmental, and utility sensors tailored to your use case</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Smartphone className="w-4 h-4 text-gpscop-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Mobile & Web Dashboards</strong> – Unified control centers for on-the-go decision-making</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <BarChart className="w-4 h-4 text-gpscop-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Automated Reports</strong> – Save time with instant logs for compliance and insights</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-gpscop-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Remote Management</strong> – Monitor operations from anywhere, anytime</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Globe className="w-4 h-4 text-gpscop-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Scalable Architecture</strong> – Built for small teams or nationwide deployments</span>
                  </div>
                </div>
                
              </motion.div>

              {/* Right Content - Image */}
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <div className="relative">
                  <img 
                    src="/lovable-uploads/275d4e15-836b-4950-a56d-5b2efdfaa693.png"
                    alt="Custom GPS Tracking Solutions"
                    className="w-full max-w-md mx-auto transform hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
                  />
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
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gpscop-primary mb-4">
                Custom GPS Tracking Solutions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover how our technology can be adapted for different industries and use cases. 
                Here are detailed examples of what we can build for you.
              </p>
            </div>

            <div className="space-y-8">
              {solutions.map((solution, index) => (
                <motion.div 
                  key={index}
                  className={`rounded-xl shadow-lg p-0 overflow-hidden ${
                    index % 2 === 0 ? 'bg-white' : 'bg-blue-50'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Main Card Content */}
                  <div className={`grid lg:grid-cols-2 gap-6 items-start p-6`}>
                    {/* Image */}
                    <motion.div 
                      className={`relative ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="relative overflow-hidden rounded-xl shadow-md">
                        <img 
                          src={solution.image}
                          alt={solution.title}
                          className="w-full h-64 object-cover transform hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gpscop-primary/15 to-transparent"></div>
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className={`space-y-4 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-gpscop-light rounded-lg text-gpscop-primary">
                          {solution.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gpscop-primary">
                          {solution.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-600 leading-relaxed text-sm">{solution.description}</p>
                      
                      {/* Features */}
                      <div>
                        <h4 className="text-base font-semibold text-gpscop-primary mb-2">Key Features and Benefits:</h4>
                        <ul className="space-y-1">
                          {solution.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start gap-2">
                              <span className="text-gpscop-accent font-bold mt-0.5 text-sm">•</span>
                              <span className="text-gray-700 text-xs leading-relaxed">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  {/* Use Cases Section - Moved to Bottom */}
                  <div className="px-6 pb-6">
                    <h4 className="text-base font-semibold text-gpscop-primary mb-3">Use Cases:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {solution.useCases.map((useCase, useCaseIndex) => (
                        <motion.div 
                          key={useCaseIndex} 
                          className="bg-white rounded-lg p-4 border border-gpscop-accent/20 shadow-sm"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: useCaseIndex * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <p className="text-gray-700 text-xs leading-relaxed">{useCase}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Solutions Section */}
        <section className="bg-gpscop-gray py-16">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gpscop-primary mb-6">
                Custom Solutions for Your Business
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Don't see your industry or use case listed? No problem! Our team of experts specializes in 
                developing custom GPS tracking and IoT solutions tailored to your specific requirements. 
                We work closely with you to understand your challenges and create innovative solutions 
                that drive efficiency and growth.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gpscop-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Lightbulb className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gpscop-primary mb-2">Consultation</h3>
                  <p className="text-gray-600">We analyze your needs and propose the best solution</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gpscop-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Settings className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gpscop-primary mb-2">Development</h3>
                  <p className="text-gray-600">Custom development tailored to your requirements</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gpscop-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gpscop-primary mb-2">Support</h3>
                  <p className="text-gray-600">Ongoing support and maintenance for your solution</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-lg px-8 py-4"
                >
                  <Mail className="mr-2 w-5 h-5" />
                  Contact Our Team
                </Button>
                <Link to="/b2b">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-gpscop-primary text-gpscop-primary hover:bg-gpscop-primary hover:text-white text-lg px-8 py-4"
                  >
                    <ArrowLeft className="mr-2 w-5 h-5" />
                    Back to B2B Solutions
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NewSolutions;
