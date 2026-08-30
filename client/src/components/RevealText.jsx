import React from 'react';
import { motion } from 'framer-motion';

const RevealText = ({ 
  text, 
  className = '', 
  delay = 0, 
  staggerDuration = 0.03,
  type = 'words', // 'words' or 'chars'
  once = true 
}) => {
  if (!text) return null;

  let items = [];
  if (type === 'words') {
    items = text.split(' ');
  } else if (type === 'chars') {
    items = text.split('');
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDuration,
        delayChildren: delay,
      }
    }
  };

  const itemVariants = {
    hidden: { y: '120%' },
    visible: {
      y: 0,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 100,
        mass: 0.5
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: once, margin: '-10%' }}
      className={`inline-flex flex-wrap ${className}`}
    >
      {items.map((item, index) => (
        <span key={index} className="overflow-hidden inline-flex">
          <motion.span variants={itemVariants} className="inline-block">
            {item}
            {type === 'words' && index < items.length - 1 && '\u00A0'}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
};

export default RevealText;
