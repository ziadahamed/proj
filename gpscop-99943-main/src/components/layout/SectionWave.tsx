import React from 'react';

const SectionWave = () => {
  return (
    <div className="relative w-full overflow-hidden">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 1440 320" 
        className="w-full"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: '30px' }}
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#072040', stopOpacity: 1}} />
            <stop offset="50%" style={{stopColor: '#072040', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#072040', stopOpacity: 1}} />
          </linearGradient>
        </defs>
        <path 
          fill="url(#waveGradient)" 
          fillOpacity="1" 
          d="M0,160L48,138.7C96,117,192,75,288,69.3C384,64,480,96,576,128C672,160,768,192,864,186.7C960,181,1056,139,1152,117.3C1248,96,1344,96,1392,96L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        ></path>
      </svg>
    </div>
  );
};

export default SectionWave;