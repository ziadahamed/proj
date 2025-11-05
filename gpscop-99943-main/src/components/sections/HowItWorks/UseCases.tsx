
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface UseCase {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface UseCasesProps {
  useCases: UseCase[];
}

const UseCases: React.FC<UseCasesProps> = ({ useCases }) => {
  return (
    <div className="rounded-2xl overflow-hidden mb-20 bg-gradient-to-br from-white to-gpscop-light shadow-lg">
      <div className="relative p-6 md:p-10">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-gpscop-dark mb-6 text-center">Use Cases</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-center mb-3">
                  <div className="rounded-full bg-gpscop-light p-2 mr-2">
                    <useCase.icon className="h-4 w-4 text-gpscop-primary" />
                  </div>
                  <span className="bg-gpscop-primary/10 text-gpscop-primary px-2 py-0.5 rounded-full text-xs font-semibold">
                    Safety Solution #{index + 1}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-gpscop-dark mb-2">
                  {useCase.title}
                </h4>
                <p className="text-gray-600 text-sm">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UseCases;
