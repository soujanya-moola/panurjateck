import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md p-6 transition-shadow hover:shadow-lg ${className}`}>
      {children}
    </div>
  );
};

export default Card;