import React from 'react';
import { motion } from 'framer-motion';
import RevealText from './RevealText';

const SectionHeading = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      {subtitle && (
        <p className="text-cafe-caramel font-semibold uppercase tracking-wider text-sm mb-3">
          {subtitle}
        </p>
      )}
      <RevealText 
        text={title} 
        className="text-4xl md:text-5xl font-serif font-bold text-cafe-charcoal"
        type="words"
        staggerDuration={0.05}
      />
    </div>
  );
};

export default SectionHeading;
