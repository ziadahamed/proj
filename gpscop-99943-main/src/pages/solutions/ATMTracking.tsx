import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, MapPin, Bell, Battery, AlertTriangle, Radio, FileText, Lock, CheckCircle, Clock, Users, TrendingDown, Wrench, Ticket, Award } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollParticleBackground from '@/components/effects/ScrollParticleBackground';
import { Button } from '@/components/ui/button';

const ATMTracking = () => {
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
              ATM Tracking Solution
            </h1>
            <p className="text-xl md:text-2xl dark:text-white light:text-black mb-8 font-medium">
              Prevent ATM Theft. Protect Financial Assets. Ensure Compliance.
            </p>
            <p className="text-lg dark:text-white light:text-black max-w-4xl mx-auto leading-relaxed">
              ATMs are among the most critical financial infrastructures - and protecting them from theft, tampering, and unauthorized movement is essential. With GPSCop's ATM Tracking Solution, banks and financial institutions gain real-time visibility, cyber-secure tracking, and instant alerts - ensuring every ATM remains safe, compliant, and operational.
            </p>
          </div>

          {/* Stay Ahead Section */}
          <div className="max-w-5xl mx-auto mb-20">
            <div className="dark:bg-gradient-to-r dark:from-gpscop-accent/10 dark:to-transparent light:bg-gradient-to-r light:from-gpscop-accent/5 light:to-transparent border-l-4 border-gpscop-accent p-8 rounded-lg">
              <p className="text-3xl md:text-4xl font-bold mb-4 dark:text-white light:text-black">
                Stay Ahead of Threats with GPSCop's Advanced ATM Tracking System
              </p>
              <p className="text-lg dark:text-white light:text-black leading-relaxed">
                Our solution empowers financial institutions to identify, monitor, and control ATM units with unmatched precision. Equipped with a powerful GPS tracker, long-lasting battery backup, and enterprise-grade cybersecurity, GPSCop's ATM tracking ensures complete protection and continuous monitoring around the clock.
              </p>
            </div>
          </div>

          {/* Key Features Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              Key Features of GPSCop's ATM Tracking System
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <Battery className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Long Battery Backup</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  A robust 1000 mAh Li-ion battery ensures uninterrupted tracking performance for up to 10 hours even during power loss or theft attempts - giving teams crucial time to respond.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <AlertTriangle className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Tamper Alert</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Receive instant notifications whenever the tracker is disconnected or tampered with, enabling immediate security response.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <Radio className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Real-Time Monitoring</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Track the location, movement, and operational status of every ATM in real time through a centralized dashboard accessible from both web and mobile platforms.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <MapPin className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Movement Detection</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Automatically detect and get notified when an ATM is relocated or moved without authorization - helping to stop theft in progress.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <FileText className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Custom Alerts & Reports</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Get instant alerts for unauthorized movement, low battery, or tampering via SMS, email, or push notifications. Download detailed reports for compliance, audits, or performance analysis anytime.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300 hover:shadow-lg">
                <Lock className="h-12 w-12 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Cybersecurity Compliance</h3>
                <p className="dark:text-white light:text-black leading-relaxed">
                  GPSCop's tracking systems follow the highest cybersecurity standards, ensuring data integrity, encryption, and protection against unauthorized access.
                </p>
              </div>
            </div>
          </div>

          {/* Why GPS Tracking Section */}
          <div className="max-w-5xl mx-auto mb-20">
            <div className="dark:bg-gpscop-accent/5 light:bg-gpscop-accent/5 p-10 rounded-2xl border dark:border-gpscop-accent/20 light:border-gpscop-accent/30">
              <p className="text-3xl md:text-4xl font-bold mb-6 dark:text-white light:text-black">
                Why GPS Tracking Is Crucial for ATM Security
              </p>
              <p className="text-lg dark:text-white light:text-black leading-relaxed mb-4">
                ATM theft and vandalism are global issues that can cause significant financial and operational losses. Modern criminals use advanced tools to relocate or break into ATMs, but with real-time GPS tracking, banks can prevent, detect, and respond to these incidents immediately.
              </p>
              <p className="text-lg dark:text-white light:text-black leading-relaxed">
                GPSCop's technology ensures that ATM units are continuously monitored, giving complete control over asset location, security, and uptime.
              </p>
            </div>
          </div>

          {/* Real Results Section */}
          <div className="max-w-5xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-8 text-center dark:text-white light:text-black">
              Real Results with GPSCop
            </p>
            <div className="dark:bg-gradient-to-br dark:from-gpscop-accent/10 dark:via-transparent dark:to-transparent light:bg-gradient-to-br light:from-gpscop-accent/5 light:via-transparent light:to-transparent border dark:border-white/10 light:border-black/10 p-10 rounded-2xl">
              <p className="text-lg dark:text-white light:text-black leading-relaxed mb-6">
                One of our major banking clients implemented GPSCop's ATM Tracking System across their network. Since deployment, they have experienced zero theft incidents and enhanced operational control.
              </p>
              <p className="text-xl font-semibold mb-4 dark:text-white light:text-black">Our system delivers:</p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg dark:text-white light:text-black">24/7 surveillance and instant alerts</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg dark:text-white light:text-black">Real-time visibility of all ATM units</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg dark:text-white light:text-black">Improved maintenance scheduling and uptime</span>
                </li>
              </ul>
              <p className="text-lg dark:text-white light:text-black leading-relaxed mt-6">
                This demonstrates how GPSCop's proven security technology helps banks and financial service providers operate safely and confidently.
              </p>
            </div>
          </div>

          {/* Hardware Advantage Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-8 text-center dark:text-white light:text-black">
              GPSCop's Hardware Advantage
            </p>
            <p className="text-lg dark:text-white light:text-black text-center mb-12 max-w-4xl mx-auto">
              Our in-house engineered GPS tracking devices meet European quality standards and ensure reliability, scalability, and compliance with global communication regulations.
            </p>
            
            <div className="dark:bg-black light:bg-white border dark:border-white/10 light:border-black/10 rounded-2xl p-10">
              <h3 className="text-2xl font-bold mb-6 dark:text-white light:text-black">Hardware Highlights</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">4G LTE Cat 1 connectivity with 2G fallback</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">Compatible with GNSS systems (GPS, Glonass, Galileo, Beidou)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">External GPS & GSM antennas (customizable) for maximum signal strength</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">Supports RS232 & RS485 interfaces for IoT and industrial use cases</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">Built-in accelerometer sensors for motion and tamper detection</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                  <span className="dark:text-white light:text-black">CE Certified for performance and safety compliance</span>
                </div>
              </div>
              <p className="dark:text-white light:text-black mt-6 italic">
                GPSCop's devices are versatile - ideal not only for ATMs but also for fleet management, transport, waste management, cold chain logistics, and agriculture.
              </p>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              Benefits of GPSCop's ATM Tracking Solution
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <Shield className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Anti-Theft Protection</h3>
                <p className="dark:text-white light:text-black">
                  Instant alerts for unauthorized access or movement ensure proactive prevention of theft and vandalism.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <MapPin className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Accurate Real-Time Location</h3>
                <p className="dark:text-white light:text-black">
                  View precise ATM coordinates and monitor your entire ATM network through one secure application.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <Clock className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">24/7 Continuous Monitoring</h3>
                <p className="dark:text-white light:text-black">
                  Uninterrupted GPS communication ensures constant visibility and uptime for your ATM infrastructure.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <TrendingDown className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Reduced Manpower Costs</h3>
                <p className="dark:text-white light:text-black">
                  Remote monitoring eliminates frequent site visits, cutting operational costs and saving valuable resources.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <Wrench className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Predictive Maintenance & Management</h3>
                <p className="dark:text-white light:text-black">
                  Plan preventive maintenance, monitor device health, and optimize replenishment - improving service availability and reliability.
                </p>
              </div>

              <div className="dark:bg-black light:bg-white p-8 rounded-xl border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all duration-300">
                <Ticket className="h-10 w-10 text-gpscop-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Ticket-Based Issue Tracking</h3>
                <p className="dark:text-white light:text-black">
                  Get automated tickets for issues like battery drain, power outage, or connectivity loss, enabling faster resolution and efficient management.
                </p>
              </div>
            </div>
          </div>

          {/* Why Choose GPSCop Section */}
          <div className="max-w-5xl mx-auto mb-20">
            <div className="text-center dark:bg-gradient-to-b dark:from-gpscop-accent/10 dark:to-transparent light:bg-gradient-to-b light:from-gpscop-accent/5 light:to-transparent p-12 rounded-2xl border dark:border-gpscop-accent/20 light:border-gpscop-accent/30">
              <Award className="h-16 w-16 text-gpscop-accent mx-auto mb-6" />
              <p className="text-4xl font-bold mb-6 dark:text-white light:text-black">
                Why Choose GPSCop?
              </p>
              <p className="text-lg dark:text-white light:text-black leading-relaxed mb-6 max-w-3xl mx-auto">
                GPSCop is a trusted provider of GPS tracking, IoT, and telematics solutions, helping businesses worldwide safeguard assets through smart, connected technologies. With deep expertise in security, compliance, and precision engineering, we help institutions protect their infrastructure and enhance operational transparency.
              </p>
              <p className="text-2xl font-bold text-gpscop-accent">
                Trusted. Tested. Technologically Advanced.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="max-w-4xl mx-auto text-center mb-8">
            <div className="dark:bg-gpscop-accent/10 light:bg-gpscop-accent/10 border-2 border-gpscop-accent p-12 rounded-2xl">
              <p className="text-4xl font-bold mb-6 dark:text-white light:text-black">
                Secure Your ATMs Today
              </p>
              <p className="text-xl dark:text-white light:text-black mb-8 leading-relaxed">
                Take control of your ATM security with GPSCop's advanced ATM Tracking Solution. Prevent theft, reduce downtime, and ensure seamless operation - all through one intelligent system.
              </p>
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white text-lg px-10 py-6 h-auto rounded-full uppercase font-semibold transition-all duration-300 hover:scale-105"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ATMTracking;