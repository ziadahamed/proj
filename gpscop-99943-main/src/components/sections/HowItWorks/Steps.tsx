
import React from 'react';

interface Step {
  number: string;
  title: string;
  description: string;
}

interface StepsProps {
  steps: Step[];
}

const Steps: React.FC<StepsProps> = ({ steps }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
      {steps.map((step, index) => (
        <div key={index} className="dark:bg-gpscop-secondary light:bg-white rounded-xl shadow-md p-6 relative border dark:border-gpscop-accent/20 light:border-black/10">
          <div className="text-4xl font-bold text-gpscop-accent/20 absolute top-4 right-4">{step.number}</div>
          <h3 className="text-xl font-semibold mb-3 dark:text-white light:text-black">{step.title}</h3>
          <p className="dark:text-gray-400 light:text-black/70 text-sm">{step.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Steps;
