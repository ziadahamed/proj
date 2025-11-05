import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bus, Users, Bell, Shield, Clock, Smartphone, MapPin, Radio, UserCheck, BellRing, CheckCircle, Lock, School, FileText, TrendingUp } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollParticleBackground from '@/components/effects/ScrollParticleBackground';
import { Button } from '@/components/ui/button';

const StudentTracking = () => {
  const scrollToContact = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen">
      <ScrollParticleBackground />
      {/* Full-page darker overlay */}
      <div className="fixed inset-0 dark:bg-black/90 light:bg-white/85 pointer-events-none z-[1]" />
      <Navbar />
      
      <main className="relative z-10 pt-32 pb-2">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-gpscop-accent hover:text-gpscop-accent/80 mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          {/* Hero Section */}
          <div className="max-w-5xl mx-auto text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 dark:text-white light:text-black">
              Student Tracking System
            </h1>
            <p className="text-xl md:text-2xl dark:text-white light:text-black mb-8 font-medium">
              Stay Informed. Stay Connected. Ensure Safety.
            </p>
            <p className="text-lg dark:text-white light:text-black max-w-4xl mx-auto leading-relaxed">
              Every parent deserves peace of mind, and every school deserves reliable control over student safety. GPSCop's Student Tracking System offers real-time visibility, instant alerts, and smart automation - ensuring that children reach school and return home safely, every day.
            </p>
          </div>

          {/* Why Choose Section */}
          <div className="max-w-5xl mx-auto mb-20">
            <div className="dark:bg-gradient-to-r dark:from-gpscop-accent/10 dark:to-transparent light:bg-gradient-to-r light:from-gpscop-accent/5 light:to-transparent border-l-4 border-gpscop-accent p-8 rounded-lg">
              <p className="text-3xl md:text-4xl font-bold mb-4 dark:text-white light:text-black">
                Why Choose GPSCop for Student Tracking?
              </p>
              <p className="text-lg dark:text-white light:text-black leading-relaxed mb-4">
                Our advanced telematics and RFID-based technology combine the power of real-time GPS tracking, automated attendance, and instant parent alerts - making student transportation safer and smarter.
              </p>
              <p className="text-lg dark:text-white light:text-black leading-relaxed">
                Whether you are a school administrator, transport manager, or concerned parent, GPSCop helps you track, monitor, and manage student travel efficiently.
              </p>
            </div>
          </div>

          {/* Key Features Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              Key Features
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <Bus className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Real-Time Bus & Student Tracking</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Live track school buses, routes, stops, and boarding details - accessible to both parents and school management via mobile and web platforms.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <Clock className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Smart ETA Alerts</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Parents receive accurate Estimated Time of Arrival (ETA) notifications, ensuring children leave home exactly on time - no more missed buses or long waits.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <Radio className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">RFID-Based Attendance</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Replace outdated manual attendance with an automated RFID system that records student boarding and deboarding in real time.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <Smartphone className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Multi-Platform Access</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Use GPSCop's intuitive mobile and web applications to manage bus fleets, monitor attendance, and receive safety alerts anytime, anywhere.
                </p>
              </div>
            </div>
          </div>

          {/* Six Essential Alerts Section */}
          <div className="max-w-5xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-8 text-center dark:text-white light:text-black">
              Six Essential Alerts for Complete Peace of Mind
            </p>
            <div className="dark:bg-gradient-to-br dark:from-gpscop-accent/10 dark:via-transparent dark:to-transparent light:bg-gradient-to-br light:from-gpscop-accent/5 light:via-transparent light:to-transparent border dark:border-white/10 light:border-black/10 p-10 rounded-2xl">
              <div className="space-y-4">
                <div className="flex items-start">
                  <BellRing className="h-6 w-6 text-gpscop-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold dark:text-white light:text-black">Departure Alert</span>
                    <span className="dark:text-white light:text-black"> – When the bus leaves the school at the end of the day</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <BellRing className="h-6 w-6 text-gpscop-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold dark:text-white light:text-black">Arrival Alert</span>
                    <span className="dark:text-white light:text-black"> – When the bus reaches school in the morning</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <BellRing className="h-6 w-6 text-gpscop-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold dark:text-white light:text-black">Boarding Alert</span>
                    <span className="dark:text-white light:text-black"> – When the student boards the school bus</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <BellRing className="h-6 w-6 text-gpscop-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold dark:text-white light:text-black">Start-Back Alert</span>
                    <span className="dark:text-white light:text-black"> – When the student starts the return journey</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <BellRing className="h-6 w-6 text-gpscop-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold dark:text-white light:text-black">Drop Alert</span>
                    <span className="dark:text-white light:text-black"> – When the student is dropped off at the bus stop</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <BellRing className="h-6 w-6 text-gpscop-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold dark:text-white light:text-black">Reached School Alert</span>
                    <span className="dark:text-white light:text-black"> – When the student safely arrives at school</span>
                  </div>
                </div>
              </div>
              <p className="text-lg dark:text-white light:text-black mt-8 leading-relaxed">
                Each alert keeps parents and school authorities informed, reducing anxiety and improving coordination.
              </p>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              Benefits of GPSCop's Student Tracking System
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <MapPin className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Monitor Real-Time Status</h3>
                <p className="dark:text-white light:text-black">
                  Get complete visibility of student movement and bus activity for both parents and school administrators.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <Shield className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Ensure Child Safety</h3>
                <p className="dark:text-white light:text-black">
                  Continuous GPS and RFID monitoring minimize risks, prevent misuse, and safeguard children during transit.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <School className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Simplify School Management</h3>
                <p className="dark:text-white light:text-black">
                  Automate attendance, optimize transport operations, and reduce manual workload for school staff.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <Users className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Promote Parental Engagement</h3>
                <p className="dark:text-white light:text-black">
                  Real-time notifications keep parents updated and involved, improving student attendance, satisfaction, and trust.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <Lock className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Role-Based Access Control</h3>
                <p className="dark:text-white light:text-black">
                  Secure login permissions ensure that only authorized faculty can view specific data, maintaining privacy and compliance.
                </p>
              </div>
            </div>
          </div>

          {/* Hardware Advantage Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-8 text-center dark:text-white light:text-black">
              GPSCop's Smart Hardware Advantage
            </p>
            <p className="text-lg dark:text-white light:text-black text-center mb-12 max-w-4xl mx-auto">
              GPSCop's student tracking system is powered by robust, certified hardware designed for precision, reliability, and scalability.
            </p>
            
            <div className="dark:bg-black light:bg-white border dark:border-white/10 light:border-black/10 rounded-2xl p-10">
              <h3 className="text-2xl font-bold mb-6 dark:text-white light:text-black">Technical Highlights</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">4G LTE Cat 1 coverage with fallback to 2G network</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">Real-time GPS and accelerometer sensor data</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">External GPS and GSM antennas (customizable)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">Supports RS232 & RS485 interfaces for IoT integrations</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">Ideal for multiple use cases: school transport, fleet management, waste management, ATM tracking, cold chain logistics, agriculture, and more</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">European quality certified and CITC (Saudi Communication Authority) approved</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="max-w-4xl mx-auto text-center mb-8">
            <div className="dark:bg-gpscop-accent/10 light:bg-gpscop-accent/10 border-2 border-gpscop-accent p-12 rounded-2xl">
              <p className="text-4xl font-bold mb-6 dark:text-white light:text-black">
                Get Started Today
              </p>
              <p className="text-xl dark:text-white light:text-black mb-8 leading-relaxed">
                Enhance student safety and bring peace of mind to parents with GPSCop's Student Tracking System. Request a free demo and discover how easily you can transform your school transportation management.
              </p>
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-lg px-10 py-6 h-auto rounded-full uppercase font-semibold transition-all duration-300 hover:scale-105"
              >
                Talk to Us
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StudentTracking;