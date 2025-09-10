import React from 'react';

const FyxlifeLogo = ({ size = 60 }) => (
  <div className={`flex items-center justify-center w-${size/4} h-${size/4} bg-white rounded-full shadow-lg`}>
    <div className="text-2xl font-bold text-green-800">🌱</div>
  </div>
);

export default FyxlifeLogo;
