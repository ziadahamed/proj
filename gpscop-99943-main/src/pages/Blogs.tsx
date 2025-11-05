
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Blogs = () => {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-grow pt-28 pb-16 relative overflow-hidden">
        {/* Abstract elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gpscop-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-gpscop-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 uppercase">GPScop <span className="text-gpscop-accent">Blog</span></h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog post placeholders */}
            {[1, 2, 3, 4, 5, 6].map((post) => (
              <div key={post} className="bg-gradient-to-br from-gpscop-secondary to-black rounded-xl shadow-lg overflow-hidden border border-gpscop-accent/30 hover:border-gpscop-accent hover:shadow-gpscop-accent/40 transition-all duration-300 hover:scale-105">
                <div className="h-48 bg-gpscop-secondary/50 flex items-center justify-center border-b border-gpscop-accent/20">
                  <span className="text-gpscop-accent/50 text-xl">Blog Image</span>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gpscop-accent mb-2">April {post}, 2025</p>
                  <h3 className="text-xl font-semibold mb-2 text-white">
                    GPS Tracking Technology: The Latest Innovations
                  </h3>
                  <p className="text-gray-400 mb-4">
                    Discover the latest advancements in GPS tracking technology and how they're changing the way we monitor what matters most.
                  </p>
                  <a href="#" className="text-gpscop-accent font-medium hover:underline">Read More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blogs;
