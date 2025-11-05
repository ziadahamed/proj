import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 dark:bg-black light:bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-12 py-16 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold dark:text-white light:text-black mb-6 uppercase">
              Get In Touch
            </h1>
            <div className="h-1.5 w-32 bg-gradient-to-r from-transparent via-gpscop-accent to-transparent mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl dark:text-gray-300 light:text-black/80 max-w-3xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="dark:bg-gradient-to-br dark:from-gpscop-secondary dark:to-black light:bg-black rounded-2xl p-8 border-2 border-gpscop-accent/30">
              <h2 className="text-3xl font-bold dark:text-white light:text-white mb-6">Send Us a Message</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium dark:text-gray-300 light:text-white mb-2">
                    Full Name
                  </label>
                  <Input 
                    type="text" 
                    placeholder="John Doe"
                    className="dark:bg-black/50 light:bg-white/10 dark:text-white light:text-white border-gpscop-accent/30 focus:border-gpscop-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium dark:text-gray-300 light:text-white mb-2">
                    Email Address
                  </label>
                  <Input 
                    type="email" 
                    placeholder="john@example.com"
                    className="dark:bg-black/50 light:bg-white/10 dark:text-white light:text-white border-gpscop-accent/30 focus:border-gpscop-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium dark:text-gray-300 light:text-white mb-2">
                    Phone Number
                  </label>
                  <Input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000"
                    className="dark:bg-black/50 light:bg-white/10 dark:text-white light:text-white border-gpscop-accent/30 focus:border-gpscop-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium dark:text-gray-300 light:text-white mb-2">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell us about your project or inquiry..."
                    rows={5}
                    className="dark:bg-black/50 light:bg-white/10 dark:text-white light:text-white border-gpscop-accent/30 focus:border-gpscop-accent"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-gpscop-accent hover:bg-gpscop-accent/80 text-white py-6 text-lg"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="dark:bg-gradient-to-br dark:from-gpscop-secondary dark:to-black light:bg-black rounded-2xl p-8 border-2 border-gpscop-accent/30">
                <h2 className="text-3xl font-bold dark:text-white light:text-white mb-6">Contact Information</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gpscop-accent/20 rounded-lg border border-gpscop-accent/40">
                      <Mail className="h-6 w-6 text-gpscop-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-white light:text-white mb-1">Email</h3>
                      <p className="dark:text-gray-300 light:text-white/80">contact@gpscop.com</p>
                      <p className="dark:text-gray-300 light:text-white/80">support@gpscop.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gpscop-accent/20 rounded-lg border border-gpscop-accent/40">
                      <Phone className="h-6 w-6 text-gpscop-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-white light:text-white mb-1">Phone</h3>
                      <p className="dark:text-gray-300 light:text-white/80">+966 XX XXX XXXX</p>
                      <p className="dark:text-gray-300 light:text-white/80">+1 (XXX) XXX-XXXX</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gpscop-accent/20 rounded-lg border border-gpscop-accent/40">
                      <MapPin className="h-6 w-6 text-gpscop-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-white light:text-white mb-1">Headquarters</h3>
                      <p className="dark:text-gray-300 light:text-white/80">
                        Riyadh, Saudi Arabia
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="dark:bg-gradient-to-br dark:from-gpscop-secondary dark:to-black light:bg-black rounded-2xl p-8 border-2 border-gpscop-accent/30">
                <h3 className="text-2xl font-bold dark:text-white light:text-white mb-4">Business Hours</h3>
                <div className="space-y-2 dark:text-gray-300 light:text-white/80">
                  <p className="flex justify-between">
                    <span className="font-medium">Monday - Friday:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="font-medium">Saturday:</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="font-medium">Sunday:</span>
                    <span>Closed</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
