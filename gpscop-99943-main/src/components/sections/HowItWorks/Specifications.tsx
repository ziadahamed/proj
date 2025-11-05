
import React from 'react';

interface Specification {
  name: string;
  value: string;
}

interface SpecificationsProps {
  specifications: Specification[];
}

const Specifications: React.FC<SpecificationsProps> = ({ specifications }) => {
  return (
    <div className="dark:bg-gpscop-secondary light:bg-white rounded-xl shadow-md p-6 mb-20 border dark:border-gpscop-accent/20 light:border-black/10">
      <h3 className="text-2xl font-bold dark:text-white light:text-black mb-6 text-center">Tech Specs — For the Nerds (and the Curious)</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <tbody>
            {specifications.map((spec, index) => (
              <tr key={index} className={index % 2 === 0 ? "dark:bg-black/20 light:bg-gray-50" : "dark:bg-transparent light:bg-white"}>
                <td className="py-3 px-4 font-medium dark:text-white light:text-black border-t dark:border-gpscop-accent/20 light:border-gray-200">{spec.name}</td>
                <td className="py-3 px-4 dark:text-gray-400 light:text-black/70 border-t dark:border-gpscop-accent/20 light:border-gray-200">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Specifications;
