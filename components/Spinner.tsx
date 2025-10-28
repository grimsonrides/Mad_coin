import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="w-24 h-24 border-8 border-dashed rounded-full animate-spin border-primary-blue"></div>
    </div>
  );
};

export default Spinner;