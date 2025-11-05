import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Activity, Package, Users, Calendar, Rocket, Building } from 'lucide-react';

const WhoWeAre = () => {
  const stats = [
    { icon: <Activity className="h-8 w-8" />, value: '125,000+', label: 'Active Devices' },
    { icon: <Package className="h-8 w-8" />, value: '100,000+', label: 'Units Manufactured' },
    { icon: <Users className="h-8 w-8" />, value: '1,000+', label: 'Business Clients' },
    { icon: <Calendar className="h-8 w-8" />, value: '14+', label: 'Years Experience' },
    { icon: <Rocket className="h-8 w-8" />, value: '105+', label: 'Projects Delivered' },
    { icon: <Building className="h-8 w-8" />, value: '10+', label: 'Countries' },
  ];

  const coreValues = [
    {
      title: 'Integrity & Ethics',
      description: 'We operate with transparency, honesty, and fairness in every partnership.'
    },
    {
      title: 'Innovation & Consistency',
      description: 'Each GPSCop solution reflects cutting-edge design, precision, and dependable performance.'
    },
    {
      title: 'Customer-Centric Focus',
      description: 'We design around real-world use — creating solutions that solve practical challenges.'
    },
    {
      title: 'Action-Driven Results',
      description: 'Every product we deliver leads to measurable impact and operational improvement.'
    },
    {
      title: 'Value-Driven Growth',
      description: 'We balance innovation, manufacturing excellence, and customer insight to achieve sustainable success.'
    }
  ];

  const ecosystem = [
    {
      icon: '⚙️',
      title: 'Hardware Innovation',
      description: 'Compact, durable, high-performance GPS devices built to last.'
    },
    {
      icon: '☁️',
      title: 'Smart Software',
      description: 'Real-time dashboards, geofencing, analytics, and AI-driven alerts.'
    },
    {
      icon: '🔒',
      title: 'Security & Reliability',
      description: 'Enterprise-grade data protection and global connectivity.'
    },
    {
      icon: '🌍',
      title: 'Scalable Solutions',
      description: 'For businesses of every size, from startups to multinational fleets.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col dark:bg-black light:bg-white relative">
      <Navbar />
      <main className="flex-grow pt-24 relative z-10">
        {/* Hero Section */}
        <section className="py-20 dark:bg-black light:bg-white">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-5xl mx-auto text-center space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold dark:text-white light:text-black uppercase leading-tight">
                Driving the Future of <span className="text-gpscop-accent">Intelligent Tracking</span>
              </h1>
              <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mx-auto"></div>
              <p className="text-xl md:text-2xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                At GPSCop, we believe location intelligence is more than just tracking - it's the bridge between data and decision-making.
              </p>
            </div>
          </div>
        </section>

        {/* Our Journey */}
        <section className="py-20 dark:bg-gpscop-secondary/20 light:bg-gray-50">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-5xl mx-auto space-y-8">
              <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed text-center">
                From a small innovation lab to a global technology company, our journey has been fueled by a simple idea:
              </p>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-gpscop-accent leading-relaxed">
                  To make every movement count — with precision, reliability, and intelligence.
                </p>
              </div>
              <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                For over a decade, GPSCop has been designing, manufacturing, and deploying advanced GPS and IoT systems that help businesses, governments, and individuals track what matters most. Our devices and platforms power real-time insights for fleets, assets, and people — transforming operations across industries worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Our Identity */}
        <section className="py-20 dark:bg-black light:bg-white">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase">
                  Our Identity
                </h2>
                <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mx-auto"></div>
                <p className="text-xl md:text-2xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                  We're not just a GPS manufacturer — we're a <span className="text-gpscop-accent font-semibold">full-stack innovation company.</span>
                </p>
                <p className="text-lg md:text-xl dark:text-foreground/70 light:text-black/70 leading-relaxed">
                  From in-house R&D and firmware engineering to AI-powered cloud analytics, every GPSCop solution is crafted with deep technical expertise and an unwavering commitment to quality.
                </p>
              </div>

              {/* Ecosystem Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                {ecosystem.map((item, index) => (
                  <div 
                    key={index}
                    className="group dark:bg-gpscop-secondary/30 light:bg-black dark:border-gpscop-accent/20 light:border-gpscop-accent/30 border rounded-2xl p-8 hover:shadow-2xl hover:shadow-gpscop-accent/30 transition-all duration-500 hover:scale-105"
                  >
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-xl font-bold dark:text-white light:text-white mb-3">{item.title}</h3>
                    <p className="dark:text-foreground/70 light:text-white/80 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 dark:bg-gpscop-secondary/20 light:bg-gray-50">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Vision */}
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase">
                  Our Vision
                </h2>
                <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent"></div>
                <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                  To be recognized among the world's top five innovators in GPS tracking and IoT hardware technology, empowering businesses and communities to make smarter, safer, and faster decisions through connected intelligence.
                </p>
              </div>

              {/* Mission */}
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase">
                  Our Mission
                </h2>
                <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent"></div>
                <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                  To deliver smart, data-driven tracking ecosystems that help organizations enhance safety, productivity, and operational intelligence — bridging the gap between physical assets and digital visibility.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 dark:bg-black light:bg-white">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase">
                  Our Core Values
                </h2>
                <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mx-auto"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coreValues.map((value, index) => (
                  <div 
                    key={index}
                    className="group dark:bg-gpscop-secondary/30 light:bg-black dark:border-gpscop-accent/20 light:border-gpscop-accent/30 border rounded-2xl p-6 hover:shadow-2xl hover:shadow-gpscop-accent/30 transition-all duration-500 hover:scale-105"
                  >
                    <h3 className="text-lg font-bold text-gpscop-accent mb-3">{value.title}</h3>
                    <p className="dark:text-foreground/70 light:text-white/80 text-sm leading-relaxed">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Global Footprint Stats */}
        <section className="py-20 dark:bg-gpscop-secondary/20 light:bg-gray-50">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase">
                  Our Global Footprint
                </h2>
                <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mx-auto"></div>
                <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                  With operations across 10+ countries and a growing network of partners, GPSCop has successfully deployed:
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="group dark:bg-gradient-to-br dark:from-gpscop-secondary dark:to-black light:bg-black rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-gpscop-accent/50 transition-all duration-500 border border-gpscop-accent/30 hover:scale-110 hover:border-gpscop-accent"
                  >
                    <div className="flex justify-center mb-4 text-gpscop-accent transform group-hover:scale-110 transition-transform duration-500">
                      {stat.icon}
                    </div>
                    <div className="text-3xl md:text-4xl font-bold dark:text-white light:text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">
                      {stat.value}
                    </div>
                    <div className="dark:text-gray-300 light:text-white/90 text-sm font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed text-center mt-12">
                From transport and logistics to telecom, construction, cold chain, and security sectors, we're helping organizations monitor, predict, and optimize with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Our People */}
        <section className="py-20 dark:bg-black light:bg-white">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-5xl mx-auto text-center space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase">
                Our People
              </h2>
              <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mx-auto"></div>
              <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                Behind every GPSCop innovation stands a team of engineers, designers, and analysts who share a single vision — to redefine what's possible in tracking technology. We thrive on curiosity, collaboration, and continuous improvement — because innovation never stops.
              </p>
            </div>
          </div>
        </section>

        {/* Closing Statement */}
        <section className="py-20 dark:bg-gpscop-secondary/20 light:bg-gray-50">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="max-w-5xl mx-auto text-center space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase">
                Beyond Tracking — <span className="text-gpscop-accent">Toward Intelligence</span>
              </h2>
              <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mx-auto"></div>
              <p className="text-lg md:text-xl dark:text-foreground/80 light:text-black/80 leading-relaxed">
                At GPSCop, we see the world not as dots on a map, but as an ecosystem of connected intelligence. We're building solutions that move beyond "where things are" — to "why they move," "how they perform," and "what's next."
              </p>
              <div className="pt-6">
                <p className="text-2xl md:text-3xl font-bold text-gpscop-accent">
                  GPSCop is more than a product.
                </p>
                <p className="text-xl md:text-2xl font-semibold dark:text-white light:text-black mt-2">
                  It's a commitment to precision, performance, and progress.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WhoWeAre;
