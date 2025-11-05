
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const QuickLinks = () => {
  // Helper function to scroll to footer contact form
  const scrollToFooterContactForm = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <div className="text-left">
      <h4 className="text-base font-semibold mb-4 border-b border-gpscop-accent pb-2 inline-block">Quick Links</h4>
      <ul className="space-y-2.5 mt-3">
        <li>
          <a href="#" className="text-gray-300 hover:text-gpscop-accent transition-colors flex items-center gap-1.5 group">
            <ChevronRight size={14} className="text-gpscop-accent opacity-0 group-hover:opacity-100 transition-all" />
            Home
          </a>
        </li>
        {/* Removed Features link */}
        <li>
          <a href="#how-it-works" className="text-gray-300 hover:text-gpscop-accent transition-colors flex items-center gap-1.5 group">
            <ChevronRight size={14} className="text-gpscop-accent opacity-0 group-hover:opacity-100 transition-all" />
            How It Works
          </a>
        </li>
        <li>
          <a 
            href="#footer-contact-form-target" 
            onClick={(e) => {
              e.preventDefault();
              scrollToFooterContactForm();
            }}
            className="text-gray-300 hover:text-gpscop-accent transition-colors flex items-center gap-1.5 group"
          >
            <ChevronRight size={14} className="text-gpscop-accent opacity-0 group-hover:opacity-100 transition-all" />
            Contact Us
          </a>
        </li>
        {/* Removed Blogs link */}
        
        {/* Support & Help Dialog */}
        <li>
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-gray-300 hover:text-gpscop-accent transition-colors flex items-center gap-1.5 group text-left">
                <ChevronRight size={14} className="text-gpscop-accent opacity-0 group-hover:opacity-100 transition-all" />
                Support and Help
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Support and Help</DialogTitle>
                <DialogDescription>
                  Need assistance with your GPSCop device? We're here for you !
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 mt-4"> {/* Added mt-4 for spacing */}
                <p className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> 
                  Setup & Installation Help
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> 
                  Troubleshooting & Technical Support
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> 
                  App & Device Guidance
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </li>
        
        {/* Privacy & Data Security Dialog */}
        <li>
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-gray-300 hover:text-gpscop-accent transition-colors flex items-center gap-1.5 group text-left">
                <ChevronRight size={14} className="text-gpscop-accent opacity-0 group-hover:opacity-100 transition-all" />
                Privacy & Data Security
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Privacy & Data Security</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <p className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span> 
                  <span><strong>End-to-end encryption:</strong> Location data is accessible only to you.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span> 
                  <span><strong>No third-party sharing:</strong> We don't sell data to advertisers.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span> 
                  <span><strong>GDPR compliant:</strong> Meets global privacy standards.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span> 
                  <span><strong>Self-destruct feature:</strong> Remotely wipe data if lost/stolen.</span>
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </li>
        
        {/* Warranty & Return Policy Dialog REMOVED */}
        
        {/* Shipping & Delivery Dialog */}
        <li>
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-gray-300 hover:text-gpscop-accent transition-colors flex items-center gap-1.5 group text-left">
                <ChevronRight size={14} className="text-gpscop-accent opacity-0 group-hover:opacity-100 transition-all" />
                Shipping & Delivery
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Shipping & Delivery</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <p className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span> 
                  <span><strong>Delivery time:</strong> 3–5 business days (India), 7–10 days (international).</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span> 
                  <span><strong>Order tracking:</strong> SMS/email updates with live courier links.</span>
                </p>
                <p className="mt-4 italic text-center">
                  "Whether you're in Chennai, Chandigarh, or Cherrapunji — GPSCop has your back."
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </li>
      </ul>
    </div>
  );
};

export default QuickLinks;
