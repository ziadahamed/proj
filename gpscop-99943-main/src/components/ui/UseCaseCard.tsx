
import React from 'react';
import { cn } from "@/lib/utils";
import { LucideIcon } from 'lucide-react';

interface UseCaseCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  recommendedProduct: string;
}

const UseCaseCard: React.FC<UseCaseCardProps> = ({
  icon: Icon,
  title,
  description,
  color,
  recommendedProduct
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md border border-gray-100 h-full flex flex-col">
      <div className="p-4 flex flex-col h-full">
        {/* Header with icon */}
        <div className={`${color} rounded-lg p-3 mb-3 flex items-center justify-center w-12 h-12`}>
          <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
        </div>
        
        {/* Content area */}
        <div className="flex-grow">
          <h3 className="text-base font-semibold mb-2 text-gpscop-dark">{title}</h3>
          <p className="text-gray-600 mb-3 text-sm">{description}</p>
          
          {/* Product recommendation */}
          <div className="mt-auto">
            <span className="text-xs text-gray-500 block">Recommended:</span>
            <p className="font-medium text-gpscop-accent text-sm">
              {recommendedProduct}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UseCaseCard;
