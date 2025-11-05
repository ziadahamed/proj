import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Droplet, Shield, Activity, Radio, Waves, Gauge, FileText, TrendingDown, Users, MapPin, Lock, Zap, Download, Bell } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollParticleBackground from '@/components/effects/ScrollParticleBackground';
import { Button } from '@/components/ui/button';

const FuelMonitoring = () => {
  const scrollToFooterContact = () => {
    const footer = document.getElementById('footer-contact-form-target');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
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
          <div className="max-w-6xl mx-auto mb-20">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gpscop-accent via-purple-400 to-gpscop-accent bg-clip-text text-transparent">
                Top-Class Fuel Monitoring System
              </h1>
              <p className="text-2xl md:text-3xl font-semibold dark:text-white light:text-black mb-6">
                Smart Fuel Management for Smarter Businesses
              </p>
              <p className="text-lg dark:text-white light:text-black max-w-4xl mx-auto mb-8">
                Make the right choice in monitoring your fuel with our next-generation Fuel Monitoring System - the ultimate tool to prevent fuel theft, false fuel filling claims, and tank drainage across your fleet or storage facilities.
              </p>
              <p className="text-base dark:text-white light:text-black max-w-4xl mx-auto mb-8">
                Powered by advanced Russian fuel level sensors with 99.5% accuracy, our system ensures real-time visibility, precision alerts, and accurate reports on fuel usage, mileage, and tank activities - all accessible via mobile and web dashboards.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-gpscop-accent/10 to-transparent border border-gpscop-accent/20">
                <Activity className="h-6 w-6 text-gpscop-accent flex-shrink-0" />
                <span className="text-sm dark:text-white light:text-black">Real-time fuel data and analytics</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-gpscop-accent/10 to-transparent border border-gpscop-accent/20">
                <Bell className="h-6 w-6 text-gpscop-accent flex-shrink-0" />
                <span className="text-sm dark:text-white light:text-black">Instant alerts for theft & drainage</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-gpscop-accent/10 to-transparent border border-gpscop-accent/20">
                <MapPin className="h-6 w-6 text-gpscop-accent flex-shrink-0" />
                <span className="text-sm dark:text-white light:text-black">Integrated GPS tracking & cloud reporting</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-gpscop-accent/10 to-transparent border border-gpscop-accent/20">
                <Shield className="h-6 w-6 text-gpscop-accent flex-shrink-0" />
                <span className="text-sm dark:text-white light:text-black">White-label & enterprise-ready</span>
              </div>
            </div>

            <div className="text-center">
              <Button 
                onClick={scrollToFooterContact}
                className="bg-gradient-to-r from-gpscop-accent to-purple-500 hover:from-gpscop-accent/90 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Get a Quote Today
              </Button>
            </div>
          </div>

          {/* Why We Built This Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <div className="dark:bg-black light:bg-white rounded-2xl p-8 md:p-12 border dark:border-white/20 light:border-black/20 shadow-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 dark:text-white light:text-black">
                Why We Built This System - and What Makes Us Different
              </h2>
              <p className="text-lg dark:text-white light:text-black mb-8">
                Every fleet owner or fuel manager faces one major challenge: <span className="text-gpscop-accent font-semibold">fuel accountability</span>.
                <br />We created this system to eliminate fuel losses and inefficiencies with data-driven precision.
              </p>

              <h3 className="text-xl font-semibold mb-4 dark:text-white light:text-black">Common challenges we solve:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Shield className="h-6 w-6 text-gpscop-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold dark:text-white light:text-black mb-1">Fuel Theft & Drainage Prevention</h4>
                    <p className="text-sm dark:text-white light:text-black">Get instant alerts and reports on unauthorized fuel activities.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-gpscop-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold dark:text-white light:text-black mb-1">Remote Multi-location Monitoring</h4>
                    <p className="text-sm dark:text-white light:text-black">Track every vehicle and fuel tank from anywhere, anytime.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Lock className="h-6 w-6 text-gpscop-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold dark:text-white light:text-black mb-1">False Refueling Detection</h4>
                    <p className="text-sm dark:text-white light:text-black">Identify fraudulent refilling claims with intelligent sensor analytics.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingDown className="h-6 w-6 text-gpscop-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold dark:text-white light:text-black mb-1">Fuel Efficiency Optimization</h4>
                    <p className="text-sm dark:text-white light:text-black">Monitor real-time consumption patterns to improve mileage and reduce wastage.</p>
                  </div>
                </div>
              </div>

              <p className="text-base dark:text-white light:text-black mt-6 italic">
                With us, you no longer need manual checks or assumptions - you get transparent data that saves time, fuel, and money.
              </p>
            </div>
          </div>

          {/* How It Works Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center dark:text-white light:text-black">
              How Our Fuel Monitoring System Works
            </h2>
            <p className="text-lg dark:text-white light:text-black text-center mb-12 max-w-3xl mx-auto">
              Our advanced GPS-enabled solution integrates seamlessly across your fleet and storage tanks:
            </p>

            <div className="grid md:grid-cols-5 gap-6 mb-8">
              {[
                { step: "1", icon: Droplet, title: "Fuel Tank & Vehicle Sensors", desc: "Capture accurate, real-time fuel data" },
                { step: "2", icon: Radio, title: "GPS Devices", desc: "Transmit data through Cell Towers and Satellites" },
                { step: "3", icon: Activity, title: "Secure Cloud Servers", desc: "Data reaches our secure cloud infrastructure" },
                { step: "4", icon: MapPin, title: "Web or Mobile Apps", desc: "Access all insights instantly" },
                { step: "5", icon: Bell, title: "Monitor Anywhere", desc: "Manage a few vehicles or nationwide fleet" }
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="bg-gradient-to-br from-card to-card/50 p-6 rounded-xl border border-border hover:border-gpscop-accent/50 transition-all shadow-md hover:shadow-lg h-full flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gpscop-accent to-purple-500 flex items-center justify-center text-white font-bold text-xl mb-4">
                      {item.step}
                    </div>
                    <item.icon className="h-10 w-10 text-gpscop-accent mb-3" />
                    <h3 className="font-semibold text-foreground mb-2 text-sm">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  {idx < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-gpscop-accent/50 to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Technology Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
              Simple, Reliable & Innovative Technology
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Capacitive Sensors */}
              <div className="bg-gradient-to-br from-card to-card/50 rounded-xl p-8 border border-border hover:border-gpscop-accent/50 transition-all shadow-lg">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Capacitive Sensors</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Detects even minor electrical changes in fuel level</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Delivers precise readings despite fuel movement or residue buildup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Non-contact design ensures durability and consistent performance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Works effectively in heat, humidity, and tough field conditions</span>
                  </li>
                </ul>
              </div>

              {/* Radar & Ultrasonic Sensors */}
              <div className="bg-gradient-to-br from-card to-card/50 rounded-xl p-8 border border-border hover:border-gpscop-accent/50 transition-all shadow-lg">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-6">
                  <Waves className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Radar & Ultrasonic Sensors</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Uses wave-based measurements for non-invasive level detection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Ideal for harsh or hazardous liquids</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Converts distance data into accurate, real-time fuel readings</span>
                  </li>
                </ul>
              </div>

              {/* Flow Sensors */}
              <div className="bg-gradient-to-br from-card to-card/50 rounded-xl p-8 border border-border hover:border-gpscop-accent/50 transition-all shadow-lg">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gpscop-accent to-cyan-500 flex items-center justify-center mb-6">
                  <Gauge className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Flow Sensors (Mechatronics)</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Measures the rate of fuel transfer from tanks to vehicles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Detects irregular flow patterns indicating leaks or theft</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gpscop-accent mt-1">•</span>
                    <span>Acts as a "fuel speedometer" for complete usage analysis</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Application Insights Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
              Application Insights: Real-Time Reports & Data Intelligence
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-red-500/10 to-transparent p-6 rounded-xl border border-red-500/20">
                <Shield className="h-12 w-12 text-red-500 mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Fuel Theft Reports</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Get detailed incident reports with date, time, quantity, and location</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Use data for insurance claims and theft prevention strategies</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-500/10 to-transparent p-6 rounded-xl border border-green-500/20">
                <Activity className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Fuel Consumption Analytics</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>View real-time fuel efficiency, cost per trip, and driver performance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Optimize operations and improve fleet fuel economy with actionable insights</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-500/10 to-transparent p-6 rounded-xl border border-blue-500/20">
                <Gauge className="h-12 w-12 text-blue-500 mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Fuel Flow Reports</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Access in-depth flow rate analysis for every vehicle</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Detect anomalies, leaks, or over-consumption instantly</span>
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-center text-muted-foreground italic">
              All reports are cloud-based, downloadable, and fully compatible with desktop and mobile applications.
            </p>
          </div>

          {/* Benefits Table */}
          <div className="max-w-6xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
              Benefits of Our Fuel Monitoring Solution
            </h2>

            <div className="bg-gradient-to-br from-card to-card/50 rounded-2xl border border-border overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-gpscop-accent/20 to-purple-500/20">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Benefit</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { benefit: "Fuel Theft Prevention", desc: "Detect and prevent unauthorized fuel usage instantly", icon: Shield },
                      { benefit: "Reduced Manpower", desc: "Eliminate manual readings and paperwork", icon: Users },
                      { benefit: "Accurate GPS Location", desc: "Track vehicles and fuel tanks in real-time", icon: MapPin },
                      { benefit: "Asset Safety", desc: "Protect valuable assets with smart alerts", icon: Lock },
                      { benefit: "Tank Movement Detection", desc: "Identify unauthorized movement or tampering", icon: Bell },
                      { benefit: "Easy Installation", desc: "Plug-and-play setup — minimal downtime", icon: Zap },
                      { benefit: "Custom Reports", desc: "Export fuel data for auditing or analytics", icon: Download },
                      { benefit: "Real-Time Alerts", desc: "Stay informed and act instantly", icon: Bell }
                    ].map((item, idx) => (
                      <tr key={idx} className="hover:bg-gpscop-accent/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <item.icon className="h-5 w-5 text-gpscop-accent flex-shrink-0" />
                            <span className="font-semibold text-foreground">{item.benefit}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{item.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-gpscop-accent/10 via-purple-500/10 to-gpscop-accent/10 rounded-2xl p-12 border border-gpscop-accent/20">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Start saving fuel and maximizing ROI
              </h2>
              <Button 
                onClick={scrollToFooterContact}
                className="bg-gradient-to-r from-gpscop-accent to-purple-500 hover:from-gpscop-accent/90 hover:to-purple-600 text-white px-10 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Request a Demo Now
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FuelMonitoring;
