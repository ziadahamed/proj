
import React, { useState } from 'react';
import { Play } from 'lucide-react';

const VideoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = "BmETWBDAw4Y";
  const videoUrl = `https://www.youtube.com/embed/${videoId}`;
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  
  return (
    <section className="py-12 md:py-16 bg-white dark:bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black dark:text-gpscop-dark mb-3">
            See Why Everyone's Hiding This in Their Bags
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto relative rounded-xl overflow-hidden shadow-xl">
          {!isPlaying ? (
            <div className="relative cursor-pointer group" onClick={() => setIsPlaying(true)}>
              <img 
                src={thumbnailUrl} 
                alt="Video thumbnail showing GPSCop tracker" 
                className="w-full h-auto aspect-video object-cover"
                onError={(e) => {
                  // Fallback to lower resolution if HD thumbnail not available
                  (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                }}
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-all">
                <div className="w-20 h-20 bg-gpscop-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="font-medium text-lg">GPSCop Setup & Usage Guide</p>
              </div>
            </div>
          ) : (
            <div className="aspect-video">
              <iframe 
                src={`${videoUrl}?autoplay=1`} 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen 
                className="w-full h-full" 
                title="GPSCop Setup & Usage Guide"
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
