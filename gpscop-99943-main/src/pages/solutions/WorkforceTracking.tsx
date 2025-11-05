import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, MapPin, Clock, BarChart } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollParticleBackground from '@/components/effects/ScrollParticleBackground';
import ServicePageCTA from '@/components/sections/ServicePageCTA';

const WorkforceTracking = () => {
  return (
    <div className="relative min-h-screen">
      <ScrollParticleBackground />
      {/* Full-page darker overlay */}
      <div className="fixed inset-0 dark:bg-black/90 light:bg-white/85 pointer-events-none z-[1]" />
      <Navbar />
      
      <main className="relative z-10 pt-32 pb-2">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-gpscop-accent hover:text-gpscop-accent/80 mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 dark:text-white light:text-black">
              Workforce Tracking Solutions
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl dark:text-white light:text-black mb-8">
                Optimize field operations and enhance workforce productivity with intelligent tracking solutions that provide real-time visibility into employee locations, activities, and performance.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-12">
                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <Users className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Employee Monitoring</h3>
                  <p className="dark:text-white light:text-black">
                    Track field workforce location and movement in real-time with mobile app-based GPS tracking.
                  </p>
                </div>

                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <Clock className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Time & Attendance</h3>
                  <p className="dark:text-white light:text-black">
                    Automated clock-in/out with geofencing, working hours tracking, and overtime management.
                  </p>
                </div>

                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <MapPin className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Job Site Verification</h3>
                  <p className="dark:text-white light:text-black">
                    Confirm employee presence at designated work sites with geofenced zones and check-in verification.
                  </p>
                </div>

                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <BarChart className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Productivity Analytics</h3>
                  <p className="dark:text-white light:text-black">
                    Detailed reports on employee movements, time spent at locations, and task completion rates.
                  </p>
                </div>
              </div>

              <p className="text-3xl font-bold mt-12 mb-6 dark:text-white light:text-black">Key Features</p>
              <ul className="space-y-3 dark:text-white light:text-black">
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Real-time GPS location tracking via mobile app
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Geofencing for job sites and work zones
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Automated attendance with clock-in/out verification
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Route history and distance traveled reports
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Task management and completion tracking
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Emergency SOS alerts and two-way communication
                </li>
              </ul>
            </div>
          </div>

          <ServicePageCTA 
            title="Track Your Workforce Efficiently"
            description="Enhance productivity and accountability with GPSCop's workforce tracking solution. Monitor field operations in real-time and optimize resource allocation."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default WorkforceTracking;