
import React from 'react';
import { Mail } from 'lucide-react';

const ContactInfo = () => {
  return (
    <div className="text-left">
      <h4 className="text-base font-semibold mb-4 border-b border-gpscop-accent pb-2 inline-block">Contact Us</h4>
      <address className="not-italic space-y-3.5 mt-3">
        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-gpscop-accent/20 rounded-full">
            <Mail size={16} className="text-gpscop-accent" />
          </div>
          <div>
            <p className="text-gray-300 text-sm">info@gpscop.com</p>
            <p className="text-gray-300 text-sm mt-1">📍 Head Office: Riyadh, Saudi Arabia</p>
            <p className="text-gray-300 text-sm mt-1">🌐 gpscop.com</p>
          </div>
        </div>
      </address>
    </div>
  );
};

export default ContactInfo;
