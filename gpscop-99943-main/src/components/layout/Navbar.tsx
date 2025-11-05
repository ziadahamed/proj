import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link, useLocation } from 'react-router-dom';
import gpscopLogo from '@/assets/gpscop-logo.png';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const scrollToFooterContactForm = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const scrollToTestimonials = () => {
    const testimonialsElement = document.getElementById('testimonials');
    if (testimonialsElement) {
      testimonialsElement.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Who We Are', path: '/who-we-are' },
    { name: 'Contact', path: '/contact' }
  ];

  const solutionLinks = [
    { name: 'ATM TRACKING', path: '/solutions/atm-tracking' },
    { name: 'FUEL MONITORING', path: '/solutions/fuel-monitoring' },
    { name: 'Fleet Management', path: '/solutions/fleet-management' },
    { name: 'STUDENT TRACKING', path: '/solutions/student-tracking' },
    { name: 'Workforce tracking', path: '/solutions/workforce-tracking' },
    { name: 'Vehicle Tracking', path: '/solutions/vehicle-tracking' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div className={`max-w-7xl mx-auto rounded-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-black/30 backdrop-blur-xl shadow-2xl border-gpscop-accent dark:border-white/20 border' 
          : 'bg-white/90 dark:bg-black border border-gpscop-accent dark:border-gpscop-accent/30'
      }`}>
        <div className="flex items-center justify-between h-16 px-6">
          <Link to="/" className="flex items-center">
            <div className="bg-gradient-to-r from-gray-400/30 via-gray-300/40 to-gray-400/30 backdrop-blur-md rounded-full p-2 px-4 shadow-sm dark:bg-none dark:backdrop-blur-none dark:shadow-none dark:p-0 dark:px-0 dark:rounded-none">
              <img 
                src={gpscopLogo} 
                alt="GPSCop Logo" 
                className="h-10 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  to={link.path}
                  className={`px-3 py-2 text-sm font-medium uppercase transition-colors flex items-center ${
                    location.pathname === link.path 
                      ? 'text-gpscop-accent' 
                      : 'text-black dark:text-white hover:text-gpscop-accent'
                  }`}
                >
                  {link.name}
                </Link>
                <div className={`absolute inset-x-0 bottom-0 h-0.5 bg-gpscop-accent transition-transform origin-left ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></div>
              </div>
            ))}
            
            {/* What We Do Dropdown */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-black dark:text-white hover:text-gpscop-accent hover:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-gpscop-accent text-sm font-medium uppercase px-3 py-2">
                    What We Do
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-64 p-4 bg-white dark:bg-black/95 backdrop-blur-xl border border-gpscop-accent dark:border-gpscop-accent/20">
                      <div className="text-xs font-semibold text-black/60 dark:text-gray-400 mb-3 px-3 uppercase">B2B</div>
                      {solutionLinks.map((solution) => (
                        <Link
                          key={solution.path}
                          to={solution.path}
                          className="block px-3 py-2 text-sm text-black dark:text-white hover:text-gpscop-accent hover:bg-black/5 dark:hover:bg-white/5 rounded transition-colors uppercase"
                        >
                          {solution.name}
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            <ThemeToggle />
            
            {/* B2B/B2C Toggle */}
            <div className="flex items-center bg-transparent border border-gpscop-accent dark:bg-white dark:border-0 rounded-full p-1">
              <Link
                to="/"
                className={`px-4 py-1.5 text-xs font-semibold uppercase rounded-full transition-all ${
                  !location.pathname.includes('/b2c') && !location.pathname.includes('/shop-now')
                    ? 'bg-gpscop-accent text-white dark:bg-black dark:text-white' 
                    : 'bg-transparent text-black hover:bg-gpscop-accent/10 dark:text-black dark:hover:bg-gray-100'
                }`}
              >
                Business
              </Link>
              <Link
                to="/b2c"
                className={`px-4 py-1.5 text-xs font-semibold uppercase rounded-full transition-all ${
                  location.pathname.includes('/b2c') || location.pathname.includes('/shop-now')
                    ? 'bg-gpscop-accent text-white dark:bg-black dark:text-white' 
                    : 'bg-transparent text-black hover:bg-gpscop-accent/10 dark:text-black dark:hover:bg-gray-100'
                }`}
              >
                Personal
              </Link>
            </div>
            
            <Button 
              size="sm" 
              className="bg-gpscop-accent hover:bg-gpscop-accent/80 text-white text-xs py-2 px-5 h-8 rounded-full uppercase border-0"
              onClick={scrollToFooterContactForm}
            >
              Contact Sales
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            
            {/* Mobile B2B/B2C Toggle */}
            <div className="flex items-center bg-transparent border border-gpscop-accent dark:bg-white dark:border-0 rounded-full p-0.5">
              <Link
                to="/"
                className={`px-2 py-1 text-[10px] font-semibold uppercase rounded-full transition-all ${
                  !location.pathname.includes('/b2c') && !location.pathname.includes('/shop-now')
                    ? 'bg-gpscop-accent text-white dark:bg-black dark:text-white' 
                    : 'bg-transparent text-black dark:text-black'
                }`}
              >
                Business
              </Link>
              <Link
                to="/b2c"
                className={`px-2 py-1 text-[10px] font-semibold uppercase rounded-full transition-all ${
                  location.pathname.includes('/b2c') || location.pathname.includes('/shop-now')
                    ? 'bg-gpscop-accent text-white dark:bg-black dark:text-white' 
                    : 'bg-transparent text-black dark:text-black'
                }`}
              >
                Personal
              </Link>
            </div>
            
            <button className="text-black dark:text-white" onClick={toggleMobileMenu}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-xl border-t border-gpscop-accent dark:border-gpscop-accent/20 rounded-b-3xl mt-2">
          <div className="px-6 py-4">
            {navLinks.map((link) => (
              <div key={link.name} className="py-2">
                <Link
                  to={link.path}
                  className={`block text-sm font-medium uppercase ${
                    location.pathname === link.path 
                      ? 'text-gpscop-accent' 
                      : 'text-black dark:text-white'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </div>
            ))}
            
            {/* Mobile What We Do Dropdown */}
            <div className="py-2">
              <div className="text-xs font-semibold text-black/60 dark:text-gray-400 mb-2 uppercase">What We Do</div>
              <div className="pl-3 space-y-2">
                <div className="text-xs text-black/50 dark:text-gray-500 mb-1 uppercase">B2B</div>
                {solutionLinks.map((solution) => (
                  <Link
                    key={solution.path}
                    to={solution.path}
                    className="block text-sm text-black dark:text-white hover:text-gpscop-accent py-1 uppercase"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {solution.name}
                  </Link>
                ))}
              </div>
            </div>
            {/* Commented for now
            <div className="py-2">
              <Link
                to="/b2b"
                className={`block text-base font-medium ${
                  location.pathname === '/b2b' 
                    ? 'text-white bg-gpscop-primary rounded-md px-3 py-2' 
                    : 'text-gpscop-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                B2B Solutions
              </Link>
            </div>
            */}
            <div className="mt-4 pb-2">
              <Button 
                className="w-full bg-gpscop-accent hover:bg-gpscop-accent/80 text-white text-sm py-2 h-9 rounded-full uppercase"
                onClick={scrollToFooterContactForm}
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
