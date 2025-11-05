import React from 'react';
import { Activity, Package, Users, Calendar, Target, Rocket, Briefcase, Globe, TrendingUp } from 'lucide-react';

const HomeAboutVision = () => {
  const stats = [
    {
      icon: <Activity className="h-10 w-10 text-gpscop-accent" />,
      value: '125,000+',
      label: 'Active Devices'
    },
    {
      icon: <Package className="h-10 w-10 text-gpscop-accent" />,
      value: '100,000+',
      label: 'Units Manufactured'
    },
    {
      icon: <Users className="h-10 w-10 text-gpscop-accent" />,
      value: '1,000+',
      label: 'Clients'
    },
    {
      icon: <Calendar className="h-10 w-10 text-gpscop-accent" />,
      value: '14+',
      label: 'Years Experience'
    },
    {
      icon: <Briefcase className="h-10 w-10 text-gpscop-accent" />,
      value: '105+',
      label: 'Projects'
    },
    {
      icon: <Users className="h-10 w-10 text-gpscop-accent" />,
      value: '100+',
      label: 'Professionals'
    },
    {
      icon: <Globe className="h-10 w-10 text-gpscop-accent" />,
      value: '10+',
      label: 'Countries'
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-gpscop-accent" />,
      value: '98%',
      label: 'Satisfaction'
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-black relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* About Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black dark:text-white mb-6 uppercase leading-tight font-raleway">
                About Us
              </h2>
              <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mx-auto mb-8"></div>
            </div>
            
            <div className="max-w-4xl mx-auto space-y-6 text-center">
              <p className="text-lg md:text-xl dark:text-white light:text-black leading-relaxed font-raleway">
                GPSCop is a <span className="text-gpscop-accent font-semibold">global leader</span> in GPS tracking and IoT innovation. 
                We design and manufacture advanced GPS hardware and deliver intelligent, cloud-based tracking solutions 
                that empower businesses to monitor fleets, assets, and people in real time.
              </p>
              <p className="text-lg md:text-xl dark:text-white light:text-black leading-relaxed font-raleway">
                With in-house R&D, customized firmware, and AI-driven analytics, GPSCop ensures unmatched reliability, 
                scalability, and security — helping enterprises optimize performance, enhance safety, and reduce operational 
                costs across industries.
              </p>
            </div>
          </div>

          {/* Vision & Mission Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold dark:text-white light:text-black uppercase tracking-wider font-raleway">
                Our Vision & Mission
              </h2>
              <div className="h-1 w-24 bg-gpscop-accent mx-auto mt-6"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Vision */}
              <div className="group dark:bg-black light:bg-white p-8 rounded-3xl border-2 border-gpscop-accent/30 hover:border-gpscop-accent hover:shadow-xl hover:shadow-gpscop-accent/30 transition-all duration-300">
                <div className="bg-gpscop-accent/20 p-4 rounded-xl w-fit mb-6 border border-gpscop-accent/40">
                  <Target className="h-12 w-12 text-gpscop-accent" />
                </div>
                <h3 className="text-2xl font-bold dark:text-white light:text-black uppercase mb-4 font-raleway">Vision</h3>
                <p className="dark:text-white light:text-black leading-relaxed font-raleway">
                  To be among the world's top 5 innovators in GPS tracking and IoT hardware technology.
                </p>
              </div>

              {/* Mission */}
              <div className="group dark:bg-black light:bg-white p-8 rounded-3xl border-2 border-gpscop-accent/30 hover:border-gpscop-accent hover:shadow-xl hover:shadow-gpscop-accent/30 transition-all duration-300">
                <div className="bg-gpscop-accent/20 p-4 rounded-xl w-fit mb-6 border border-gpscop-accent/40">
                  <Rocket className="h-12 w-12 text-gpscop-accent" />
                </div>
                <h3 className="text-2xl font-bold dark:text-white light:text-black uppercase mb-4 font-raleway">Mission</h3>
                <p className="dark:text-white light:text-black leading-relaxed font-raleway">
                  To empower businesses and government organizations with smart, data-driven tracking systems that enhance safety, productivity, and informed decision-making.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold dark:text-white light:text-black uppercase font-raleway">
                Our Impact
              </h2>
              <div className="h-1 w-24 bg-gpscop-accent mx-auto mt-6"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="group dark:bg-black light:bg-white rounded-2xl p-6 text-center border-2 border-gpscop-accent/30 hover:border-gpscop-accent hover:shadow-xl hover:shadow-gpscop-accent/30 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold dark:text-white light:text-black mb-2 group-hover:text-gpscop-accent transition-colors font-raleway">
                    {stat.value}
                  </div>
                  <div className="dark:text-white light:text-black text-sm font-medium font-raleway">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAboutVision;
