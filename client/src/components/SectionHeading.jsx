import React from 'react';

const SectionHeading = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      {subtitle && (
        <p className="text-cafe-caramel font-semibold uppercase tracking-wider text-sm mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-serif text-cafe-charcoal font-bold">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeading;
