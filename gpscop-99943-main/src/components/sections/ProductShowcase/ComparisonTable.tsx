
import React from 'react';
import { motion } from 'framer-motion';

const ComparisonTable: React.FC = () => {
  return <div className="dark:bg-gpscop-secondary light:bg-white rounded-xl p-6 shadow-md border dark:border-gpscop-accent/20 light:border-black/10">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold dark:text-white light:text-black">GPSCop Compared to AirTag and Tile </h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="dark:bg-black/20 light:bg-gray-50">
              <th className="py-3 px-4 text-left font-semibold dark:text-white light:text-black">Feature</th>
              <th className="py-3 px-4 text-center font-semibold dark:text-white light:text-black">GPSCop</th>
              <th className="py-3 px-4 text-center font-semibold dark:text-white light:text-black">AirTag</th>
              <th className="py-3 px-4 text-center font-semibold dark:text-white light:text-black">Tile Pro</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t dark:border-gpscop-accent/20 light:border-gray-100">
              <td className="py-3 px-4 font-medium dark:text-gray-300 light:text-black">Real-Time GPS</td>
              <td className="py-3 px-4 text-center text-green-600 font-medium">✅ Yes</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
            </tr>
            <tr className="border-t dark:border-gpscop-accent/20 light:border-gray-100">
              <td className="py-3 px-4 font-medium dark:text-gray-300 light:text-black">Works Without Phone Nearby</td>
              <td className="py-3 px-4 text-center text-green-600 font-medium">✅ Yes</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
            </tr>
            <tr className="border-t dark:border-gpscop-accent/20 light:border-gray-100">
              <td className="py-3 px-4 font-medium dark:text-gray-300 light:text-black">Built-in eSIM</td>
              <td className="py-3 px-4 text-center text-green-600 font-medium">✅ Yes</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
            </tr>
            <tr className="border-t dark:border-gpscop-accent/20 light:border-gray-100">
              <td className="py-3 px-4 font-medium dark:text-gray-300 light:text-black">Rechargeable Battery</td>
              <td className="py-3 px-4 text-center text-green-600 font-medium">✅ Yes</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
            </tr>
            <tr className="border-t dark:border-gpscop-accent/20 light:border-gray-100">
              <td className="py-3 px-4 font-medium dark:text-gray-300 light:text-black">Geo-fencing Alerts</td>
              <td className="py-3 px-4 text-center text-green-600 font-medium">✅ Yes</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
              <td className="py-3 px-4 text-center text-yellow-600 font-medium">✅ Limited</td>
            </tr>
            <tr className="border-t dark:border-gpscop-accent/20 light:border-gray-100">
              <td className="py-3 px-4 font-medium dark:text-gray-300 light:text-black">Multi-use (Kids, Pets, Vehicles)</td>
              <td className="py-3 px-4 text-center text-green-600 font-medium">✅ Yes</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
              <td className="py-3 px-4 text-center text-red-500 font-medium">❌ No</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      {/* Improved layout for bottom section with text and image in a more visually pleasing arrangement */}
      <div className="mt-8 flex flex-col md:flex-row items-center gap-6">
        <div className="text-left max-w-md order-2 md:order-1">
          <p className="text-sm dark:text-gray-400 light:text-black/70">AirTags/Tile Pro works within Bluetooth range or in the presence of an iPhone</p>
          <p className="text-sm font-medium dark:text-white light:text-black mt-2">GPSCop doesn't play like that, it tracks anything anywhere.</p>
          <p className="text-sm font-bold text-gpscop-accent mt-1">This isn't a toy. This is next-gen safety, in a 30g shell.</p>
        </div>
        
        {/* GPSCop Image with Animation - placed first on mobile, second on desktop */}
        <motion.div 
          className="relative order-1 md:order-2 md:ml-auto"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.img 
            src="/lovable-uploads/6fb14db6-f4ad-4f6e-9649-054178e75706.png"
            alt="GPSCop Tracker" 
            className="w-48 h-48 object-contain rounded-lg shadow-md"
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.2 }
            }}
          />
          <motion.div 
            className="absolute -top-2 -right-2 bg-gpscop-accent text-white text-xs font-bold py-1 px-3 rounded-full shadow-md"
            initial={{ rotate: -10, scale: 0.8, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.3 }}
          >
            SUPERIOR
          </motion.div>
        </motion.div>
      </div>
    </div>;
};
export default ComparisonTable;
