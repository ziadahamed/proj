
import React from 'react';
import { Target, Rocket, Briefcase, Users, Globe, TrendingUp } from 'lucide-react';

const HomeVisionMission = () => {
  const achievements = [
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
    <section className="h-screen min-h-[700px] dark:bg-black/80 light:bg-white relative overflow-hidden flex items-center">
      
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold dark:text-white light:text-black uppercase tracking-wider">
              Our Vision & Mission
            </h2>
            <div className="h-1 w-24 bg-gpscop-accent mx-auto mt-6"></div>
          </div>
          
          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Vision */}
            <div className="group dark:bg-gradient-to-br dark:from-gpscop-secondary/40 dark:to-transparent light:bg-white p-6 rounded-3xl border border-gpscop-accent/30 hover:border-gpscop-accent hover:shadow-2xl hover:shadow-gpscop-accent/30 transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gpscop-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="bg-gpscop-accent/20 p-4 rounded-xl w-fit mb-4 border border-gpscop-accent/40">
                  <Target className="h-10 w-10 text-gpscop-accent" />
                </div>
                <h3 className="text-2xl font-bold dark:text-white light:text-black uppercase mb-4">Vision</h3>
                <p className="dark:text-gray-300 light:text-black/70 leading-relaxed">
                  To be among the world's top 5 innovators in GPS tracking and IoT hardware technology.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="group dark:bg-gradient-to-br dark:from-gpscop-secondary/40 dark:to-transparent light:bg-white p-6 rounded-3xl border border-gpscop-accent/30 hover:border-gpscop-accent hover:shadow-2xl hover:shadow-gpscop-accent/30 transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gpscop-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="bg-gpscop-accent/20 p-4 rounded-xl w-fit mb-4 border border-gpscop-accent/40">
                  <Rocket className="h-10 w-10 text-gpscop-accent" />
                </div>
                <h3 className="text-2xl font-bold dark:text-white light:text-black uppercase mb-4">Mission</h3>
                <p className="dark:text-gray-300 light:text-black/70 leading-relaxed">
                  To empower businesses and government organizations with smart, data-driven tracking systems that enhance safety, productivity, and informed decision-making.
                </p>
              </div>
            </div>

            {/* Achievements Compact Grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="group dark:bg-gradient-to-br dark:from-gpscop-secondary/50 dark:to-black light:bg-white rounded-2xl p-4 text-center border-2 border-gpscop-accent/30 hover:shadow-xl hover:shadow-gpscop-accent/40 transition-all duration-500 hover:scale-105 hover:border-gpscop-accent relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gpscop-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex justify-center mb-2 transform group-hover:scale-110 transition-transform duration-500">
                      {React.cloneElement(achievement.icon, { className: "h-6 w-6 text-gpscop-accent" })}
                    </div>
                    <div className="text-2xl font-bold dark:text-white light:text-black mb-1 group-hover:text-gpscop-accent transition-colors">
                      {achievement.value}
                    </div>
                    <div className="dark:text-gray-300 light:text-black/70 text-xs font-medium">
                      {achievement.label}
                    </div>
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

export default HomeVisionMission;
