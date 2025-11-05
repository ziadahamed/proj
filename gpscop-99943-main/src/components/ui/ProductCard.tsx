import React from 'react';
import { Badge } from "@/components/ui/badge";
interface ProductCardProps {
  name: string;
  image: string;
  description: string;
  features?: string[];
  bestFor?: string;
  isPopular?: boolean;
  price?: string;
}
const ProductCard: React.FC<ProductCardProps> = ({
  name,
  image,
  description,
  isPopular = false
}) => {
  return <div className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl h-full flex flex-col ${isPopular ? 'border-2 border-gpscop-accent' : ''}`}>
      {/* Responsive image section with fixed aspect ratio */}
      <div className="relative w-full h-48">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        {isPopular && <div className="absolute top-3 right-3">
            <Badge className="bg-gpscop-accent text-white font-medium px-3 py-1 rounded-md shadow-md text-xs sm:text-sm">
              Most Popular
            </Badge>
          </div>}
      </div>
      
      {/* Content section with simplified design */}
      
    </div>;
};
export default ProductCard;