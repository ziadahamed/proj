
import React from 'react';
import ProductHeading from './ProductHeading';
import WhyGPSCop from './WhyGPSCop';
import ComparisonTable from './ComparisonTable';

const ProductShowcase = () => {
  return <section id="products" className="py-1 md:py-1 dark:bg-gpscop-gray light:bg-white">
      <div className="container mx-auto px-4">
        <ProductHeading />
        <WhyGPSCop />
        <ComparisonTable />
      </div>
    </section>;
};
export default ProductShowcase;
