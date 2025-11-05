
import React from 'react';

const ImageTest = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Image Test Page</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold">First Slide Image:</h2>
          <img 
            src="/lovable-uploads/025e3bc3-d4eb-430b-8809-8bbe45a5a51a.png" 
            alt="First slide" 
            className="max-w-md border rounded shadow-md"
          />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold">Second Slide Image:</h2>
          <img 
            src="/lovable-uploads/4cf1ce99-bb85-4827-b972-8e9f41b23a02.png" 
            alt="Second slide" 
            className="max-w-md border rounded shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageTest;
