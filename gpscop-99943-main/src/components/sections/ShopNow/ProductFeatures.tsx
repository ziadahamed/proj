
import React from 'react';
import { Battery, Droplets, Shield } from 'lucide-react';

interface ProductFeaturesProps {
  features: string[];
}

const ProductFeatures: React.FC<ProductFeaturesProps> = ({ features }) => {
  return (
    <div className="grid grid-cols-2 gap-2 text-xs">
      {features.slice(0, 6).map((feature, idx) => (
        <div key={idx} className="flex items-center gap-2 text-gray-700 bg-gray-50 rounded-lg p-2">
          {idx === 0 && <Battery className="w-3 h-3 text-gpscop-secondary flex-shrink-0" />}
          {idx === 2 && <Droplets className="w-3 h-3 text-gpscop-secondary flex-shrink-0" />}
          {idx === 4 && <Shield className="w-3 h-3 text-gpscop-secondary flex-shrink-0" />}
          <span>{feature}</span>
        </div>
      ))}
    </div>
  );
};

export default ProductFeatures;
