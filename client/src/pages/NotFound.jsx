import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <div className="pt-24 min-h-screen bg-cafe-cream flex items-center justify-center px-4 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl"
      >
        <h1 className="text-9xl font-serif font-bold text-cafe-charcoal mb-4">404</h1>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-cafe-charcoal mb-6">Looks Like You Took a Wrong Turn.</h2>
        <p className="text-lg text-gray-600 mb-10">
          Don't worry. There's probably coffee waiting somewhere else.
        </p>
        <Button to="/" variant="primary" className="px-10 py-4 text-lg">
          Back Home
        </Button>
      </motion.div>
    </div>
  );
};

export default NotFound;
