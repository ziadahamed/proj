
import React from 'react';
import FooterWave from './footer/FooterWave';
import CompanyInfo from './footer/CompanyInfo';
import ContactForm from './footer/ContactForm';
import QuickLinks from './footer/QuickLinks';
import ContactInfo from './footer/ContactInfo';
import FooterCopyright from './footer/FooterCopyright';

const Footer = () => {
  return (
    <footer className="relative">
      {/* Black semi-transparent overlay before footer */}
      <div className="h-24 bg-gradient-to-b from-transparent to-black/50" />
      
      {/* Wave decoration at the top of the footer */}
      <FooterWave />
      
      {/* Footer content */}
      <div className="bg-black py-12 border-t border-gpscop-accent/20">
        <div className="container mx-auto px-6">
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Left Column: Company Info */}
            <div className="space-y-10">
              <CompanyInfo />
            </div>

            {/* Center Column: Contact Form */}
            <div id="footer-contact-form-target" className="space-y-10">
              <ContactForm />
            </div>

            {/* Right Column: Address/Contact Info and Quick Links */}
            <div className="space-y-10"> {/* Added space-y here */}
              <ContactInfo />
              <QuickLinks /> {/* Moved QuickLinks here */}
            </div>
          </div>

          {/* Copyright section */}
          <FooterCopyright />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
