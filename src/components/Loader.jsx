// src/components/Loader.jsx
import React from 'react';
import { InfinitySpin } from 'react-loader-spinner';

const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-[400px] w-full">
      <InfinitySpin width="200" color="#FF2625" />
    </div>
  );
};

export default Loader;