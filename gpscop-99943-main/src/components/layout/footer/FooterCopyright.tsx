
import React from 'react';
import { Heart } from 'lucide-react';

const FooterCopyright = () => {
  return (
    <div className="mt-12 pt-6 text-gray-400 text-sm border-t border-white/10">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} GPSCop. All rights reserved.</p>
      </div>
      
      <p className="flex items-center justify-center mt-4">
        Empowering Businesses Through Intelligent GPS and IoT Innovation <Heart size={12} className="mx-1.5 text-gpscop-accent animate-pulse" />
      </p>
    </div>
  );
};

export default FooterCopyright;
