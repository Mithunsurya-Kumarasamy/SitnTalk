import React from 'react';

const Loading = ({ fullScreen = false }) => {
  const containerClasses = fullScreen 
    ? 'fixed inset-0 flex items-center justify-center bg-cafe-cream z-50'
    : 'flex items-center justify-center py-12';

  return (
    <div className={containerClasses}>
      <div className="w-12 h-12 border-4 border-cafe-beige border-t-cafe-caramel rounded-full animate-spin"></div>
    </div>
  );
};

export default Loading;
