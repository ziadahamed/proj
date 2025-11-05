import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Truck, Clock, MapPin, Activity } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollParticleBackground from '@/components/effects/ScrollParticleBackground';
import ServicePageCTA from '@/components/sections/ServicePageCTA';

const FleetManagement = () => {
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
              Fleet Management Solutions
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl dark:text-white light:text-black mb-8">
                Transform your fleet operations with intelligent GPS tracking, real-time analytics, and automated workflows that boost efficiency and reduce operational costs.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-12">
                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <Truck className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Live Vehicle Tracking</h3>
                  <p className="dark:text-white light:text-black">
                    Monitor your entire fleet in real-time with accurate GPS positioning and movement history.
                  </p>
                </div>

                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <Clock className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Time Management</h3>
                  <p className="dark:text-white light:text-black">
                    Track working hours, idle time, and optimize driver schedules for maximum productivity.
                  </p>
                </div>

                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <MapPin className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Route Optimization</h3>
                  <p className="dark:text-white light:text-black">
                    Plan efficient routes, reduce fuel consumption, and improve on-time delivery performance.
                  </p>
                </div>

                <div className="dark:bg-black light:bg-white p-6 rounded-lg border dark:border-white/10 light:border-black/10 hover:border-gpscop-accent transition-all">
                  <Activity className="h-10 w-10 text-gpscop-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">Performance Insights</h3>
                  <p className="dark:text-white light:text-black">
                    Comprehensive dashboards with KPIs, driver behavior scores, and maintenance alerts.
                  </p>
                </div>
              </div>

              <p className="text-3xl font-bold mt-12 mb-6 dark:text-white light:text-black">Key Features</p>
              <ul className="space-y-3 dark:text-white light:text-black">
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Real-time GPS tracking with 5-second updates
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Driver behavior monitoring (speeding, harsh braking, idling)
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Maintenance scheduling and service reminders
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Fuel consumption tracking and cost analysis
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Customizable reports and automated notifications
                </li>
                <li className="flex items-start">
                  <span className="text-gpscop-accent mr-2">•</span>
                  Mobile app for drivers and fleet managers
                </li>
              </ul>
            </div>
          </div>

          <ServicePageCTA 
            title="Optimize Your Fleet Today"
            description="Transform your fleet operations with GPSCop's intelligent tracking solutions. Reduce costs, improve efficiency, and gain complete visibility."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FleetManagement;