import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent } from './card';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  company: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, content, company, rating }) => {
  return (
    <Card className="bg-black border border-gpscop-accent/30 hover:border-gpscop-accent hover:scale-105 hover:shadow-xl hover:shadow-gpscop-accent/20 transition-all duration-500 h-full group">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex items-center mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-gpscop-accent text-gpscop-accent group-hover:scale-110 transition-transform duration-300" />
          ))}
        </div>
        
        <p className="text-sm text-white/80 mb-6 flex-grow italic leading-relaxed">
          "{content}"
        </p>
        
        <div>
          <p className="font-bold text-gpscop-accent text-sm group-hover:text-white transition-colors duration-300">{company}</p>
          <p className="font-semibold text-white mt-1">{name}</p>
          <p className="text-sm text-white/60">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
