import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Car, Shield, Activity, Wrench, BarChart3, AlertTriangle, Smartphone, MapPin, Clock, Gauge, Filter, FileText, CheckCircle2, Fuel, Trash2, Bus, Landmark, Thermometer, Users } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollParticleBackground from '@/components/effects/ScrollParticleBackground';
import ServicePageCTA from '@/components/sections/ServicePageCTA';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const VehicleTracking = () => {
  return (
    <div className="relative min-h-screen">
      <ScrollParticleBackground />
      <div className="fixed inset-0 dark:bg-black/90 light:bg-white/85 z-[1]" />
      <div className="relative z-10">
        <Navbar />
      
      <main className="relative pt-32 pb-2">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          {/* Hero Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 dark:text-white light:text-black">
              VEHICLE TRACKING
            </h1>
            
            <p className="text-2xl md:text-3xl font-semibold mb-8 dark:text-white light:text-black">
              Organize, Track, and Optimize Your Car's Assets
            </p>

            <div className="space-y-4 text-lg dark:text-white light:text-black">
              <p className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                Used by countless fleet owners for reliable management and peace of mind.
              </p>
              <p className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                Real-time tracking and alerts keep your vehicles secure 24/7.
              </p>
              <p className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                Evaluate performance, promote safety, and reduce misuse.
              </p>
              <p className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                Extend vehicle life and boost ROI with data-driven decisions.
              </p>
            </div>
          </div>

          {/* What Makes Our Solution Unique */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              What Makes Our Vehicle Tracking Solution Unique
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="light:bg-white dark:bg-black p-8 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Activity className="h-12 w-12 text-primary mb-6" />
                <p className="text-2xl font-semibold mb-4 dark:text-white light:text-black">Encouraging Responsible Driving</p>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Our vehicle tracking system enables businesses to monitor driver behavior, control speeding, detect idling, and identify unsafe driving patterns. By promoting accountability and awareness, it helps organizations reduce accident risks and foster safer driving practices across their fleets.
                </p>
              </div>

              <div className="light:bg-white dark:bg-black p-8 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Wrench className="h-12 w-12 text-primary mb-6" />
                <p className="text-2xl font-semibold mb-4 dark:text-white light:text-black">Simplifying Fleet Maintenance</p>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Our fleet maintenance module automatically tracks and records all maintenance activities, including oil changes, tire inspections, and general servicing. The system generates comprehensive reports and provides timely reminders for upcoming maintenance, ensuring optimal vehicle performance and minimizing repair costs.
                </p>
              </div>

              <div className="light:bg-white dark:bg-black p-8 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <BarChart3 className="h-12 w-12 text-primary mb-6" />
                <p className="text-2xl font-semibold mb-4 dark:text-white light:text-black">Optimizing Fleet Utilization</p>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Our solution provides clear insights into vehicle usage patterns, identifying overused or underused assets. With actionable data, businesses can optimize resource allocation, reduce idle time, and improve overall fleet productivity.
                </p>
              </div>

              <div className="light:bg-white dark:bg-black p-8 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Shield className="h-12 w-12 text-primary mb-6" />
                <p className="text-2xl font-semibold mb-4 dark:text-white light:text-black">Preventing Theft and Unauthorized Usage</p>
                <p className="dark:text-white light:text-black leading-relaxed">
                  Our vehicle tracking system offers real-time GPS tracking, instant anti-theft alerts, and remote immobilization capabilities. These features enable fleet managers to respond immediately to unauthorized movements and safeguard company assets effectively.
                </p>
              </div>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              OUR VEHICLE TRACKING SOLUTION'S BENEFITS
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: MapPin, text: "With only one click, you can see your asset's position, motions, status, and behavior!" },
                { icon: AlertTriangle, text: "Use Geo Zone Violation Alerts to stop theft. The ability to remotely turn off the car's fuel and power." },
                { icon: Shield, text: "Prevent the operators' personal use and fraud. Use geozone and idle warnings to boost operator productivity." },
                { icon: Filter, text: "You can search for vehicles using the vehicle filtering option by grouping vehicles, vehicle type, and specific department or organization." },
                { icon: FileText, text: "Offers a range of configurable management reports that enable managers to assess the market performance of their fleets and equipment." },
                { icon: Gauge, text: "Establish speed limits and receive notifications when drivers—even those operating within geo zones—go over them." }
              ].map((item, idx) => (
                <div key={idx} className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20">
                  <item.icon className="h-10 w-10 text-primary mb-4" />
                  <p className="dark:text-white light:text-black">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard Overview */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-3xl md:text-4xl font-bold mb-8 dark:text-white light:text-black">
              An Overview of Our GPS Tracking Software
            </p>

            <div className="light:bg-white dark:bg-black p-8 rounded-lg border dark:border-white/20 light:border-black/20">
              <p className="text-2xl font-semibold mb-4 dark:text-white light:text-black flex items-center">
                <BarChart3 className="h-8 w-8 text-primary mr-3" />
                A DASHBOARD
              </p>
              <p className="dark:text-white light:text-black leading-relaxed">
                The dashboard offers a thorough summary of your whole fleet at a glance. View important metrics such as odometer readings, speedometer summaries, unused vehicles, alarms, current statuses, and even distribution information. As you monitor any problems with overspeeding and underutilized assets, you may quickly identify your top performers in categories like engine hours and odometer readings.
              </p>
            </div>
          </div>

          {/* Advantages */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              ADVANTAGES OF OUR TRACKING SYSTEM
            </p>

            <div className="light:bg-primary/10 dark:bg-primary/20 p-8 rounded-lg border border-primary/50 mb-12">
              <Smartphone className="h-12 w-12 text-primary mb-4 mx-auto" />
              <p className="text-xl font-semibold text-center dark:text-white light:text-black mb-4">
                THE DIFFICULTIES OF PORTING YOUR LAPTOPS AROUND ARE OVER.
              </p>
              <p className="text-lg text-center dark:text-white light:text-black">
                USE YOUR MOBILE DEVICE TO TRACK YOUR VEHICLES EVERYDAY ON THE GO.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: MapPin, title: "Real-time GPS tracking of vehicles", text: "The precise position of each vehicle is provided by the data, which is updated every few seconds. With a single click, you can see your asset's position, motions, status, and behavior!" },
                { icon: Clock, title: "Live History Of Vehicle Tracking", text: "For a maximum of one year, you can consult your car's historical data at any time. The past tracks are available for hourly, weekly, or custom range retrieval." },
                { icon: MapPin, title: "Identify nearby assets", text: "You might quickly search any neighboring cars with this option. Establish a radius, and you will be able to observe every car in the designated region." },
                { icon: Filter, title: "Sort vehicles according to their condition", text: "You may manage your fleet with little effort by classifying your assets according to certain criteria." }
              ].map((item, idx) => (
                <div key={idx} className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20">
                  <item.icon className="h-10 w-10 text-primary mb-4" />
                  <p className="text-xl font-semibold mb-3 dark:text-white light:text-black">{item.title}</p>
                  <p className="dark:text-white light:text-black">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Methods/Solutions Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <p className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              METHODS AVAILABLE FROM OUR TRACKING SOLUTION
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Fuel className="h-10 w-10 text-primary mb-4" />
                <p className="text-xl font-semibold mb-3 dark:text-white light:text-black">Fuel Monitoring System</p>
                <p className="dark:text-white light:text-black mb-4">
                  Our gasoline monitoring system offers companies real-time tracking, comprehensive reports, and fuel level warnings, maximizing usage and cutting expenses through effective monitoring.
                </p>
                <Link to="/solutions/fuel-monitoring" className="text-primary hover:underline text-sm font-medium">
                  View the Benefits of Our Solution →
                </Link>
              </div>

              <div className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Trash2 className="h-10 w-10 text-primary mb-4" />
                <p className="text-xl font-semibold mb-3 dark:text-white light:text-black">Garbage Collection Management System</p>
                <p className="dark:text-white light:text-black mb-4">
                  Using GPS, RFID, and other technologies, the Garbage Collection Management System monitors the locations, routes, and output of garbage trucks.
                </p>
              </div>

              <div className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Bus className="h-10 w-10 text-primary mb-4" />
                <p className="text-xl font-semibold mb-3 dark:text-white light:text-black">School Bus Tracking System</p>
                <p className="dark:text-white light:text-black mb-4">
                  Use these six GPS alerts to stay informed about your child's safety: boarding buses (morning and evening), arrival at school and a reminder to arrive home.
                </p>
                <Link to="/solutions/student-tracking" className="text-primary hover:underline text-sm font-medium">
                  Monitor Your Child's Academic Progress →
                </Link>
              </div>

              <div className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Landmark className="h-10 w-10 text-primary mb-4" />
                <p className="text-xl font-semibold mb-3 dark:text-white light:text-black">ATM Tracking Solution</p>
                <p className="dark:text-white light:text-black mb-4">
                  The Advanced ATM tracker with a 100,000mAh battery backup, call functionality, and a waterproof housing for optimum performance is used for live tracking.
                </p>
                <Link to="/solutions/atm-tracking" className="text-primary hover:underline text-sm font-medium">
                  Monitor and Protect Your ATMs 24/7 →
                </Link>
              </div>

              <div className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Thermometer className="h-10 w-10 text-primary mb-4" />
                <p className="text-xl font-semibold mb-3 dark:text-white light:text-black">Temperature Monitoring System</p>
                <p className="dark:text-white light:text-black mb-4">
                  Using a thermometer and cutting-edge communication technology, the Temperature Monitoring System guarantees accurate temperature control.
                </p>
              </div>

              <div className="light:bg-white dark:bg-black p-6 rounded-lg border dark:border-white/20 light:border-black/20 hover:border-primary transition-colors">
                <Users className="h-10 w-10 text-primary mb-4" />
                <p className="text-xl font-semibold mb-3 dark:text-white light:text-black">Workforce Tracking Solution</p>
                <p className="dark:text-white light:text-black mb-4">
                  Administrators may easily monitor the workforce with the help of the Workforce Tracking system, which guarantees that the appropriate individuals are present at the appropriate time and location.
                </p>
                <Link to="/solutions/workforce-tracking" className="text-primary hover:underline text-sm font-medium">
                  Learn More About Employee Tracking →
                </Link>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-4xl mx-auto mb-20">
            <p className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              Commonly Asked Questions
            </p>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="light:bg-white dark:bg-black border dark:border-white/20 light:border-black/20 rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold dark:text-white light:text-black hover:text-primary">
                  What is the tracking system for vehicles?
                </AccordionTrigger>
                <AccordionContent className="dark:text-white light:text-black leading-relaxed">
                  GPS is used by a vehicle tracking system to track a car's position, speed, and movement in real time. Features like geofencing, analysis of driver behavior, and maintenance notifications provide improved security, fleet management, and operational efficiency.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="light:bg-white dark:bg-black border dark:border-white/20 light:border-black/20 rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold dark:text-white light:text-black hover:text-primary">
                  How can I follow my car?
                </AccordionTrigger>
                <AccordionContent className="dark:text-white light:text-black leading-relaxed">
                  Use our service to follow your car and receive real-time GPS updates on your phone, with data being updated every few seconds. You can search for nearby assets by defining a search radius, sort vehicles based on particular criteria, and view historical location data for up to a year.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="light:bg-white dark:bg-black border dark:border-white/20 light:border-black/20 rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold dark:text-white light:text-black hover:text-primary">
                  How can a GPS location be tracked?
                </AccordionTrigger>
                <AccordionContent className="dark:text-white light:text-black leading-relaxed">
                  By placing our device in your car and turning on our program on your computer or smartphone, you can track the location of your GPS unit. Other capabilities include driver behavior analysis, geofencing alerts, speed alerts, idle time notifications, and the ability to play back historical routes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="light:bg-white dark:bg-black border dark:border-white/20 light:border-black/20 rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold dark:text-white light:text-black hover:text-primary">
                  What is a fleet management system used for?
                </AccordionTrigger>
                <AccordionContent className="dark:text-white light:text-black leading-relaxed">
                  A fleet management system provides services like asset management, driver behavior analysis, route planning, maintenance scheduling, fuel monitoring, real-time tracking, and compliance checks. Our solution offers dynamic features including live tracking, historical data, alarms, and reports.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <ServicePageCTA 
            title="Get Started Today"
            description="Transform your fleet operations with GPSCop's Vehicle Tracking System. Request a free demo and discover how easily you can optimize your fleet management."
          />
        </div>
      </main>

      <Footer />
      </div>
    </div>
  );
};

export default VehicleTracking;
