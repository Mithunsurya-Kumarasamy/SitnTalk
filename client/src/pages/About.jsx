import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="relative w-full py-24 flex items-center justify-center px-4 sm:px-8 lg:px-24 pointer-events-none">
      <div className="max-w-sm md:max-w-xl w-full pointer-events-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[clamp(2.5rem,6vw,3.5rem)] font-serif font-bold text-cafe-cream mb-4 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] leading-tight">
            Made With Intention.
          </h2>
          <p className="text-[clamp(1rem,2vw,1.15rem)] text-cafe-cream/90 font-light tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-relaxed">
            SitNTalk started with a simple idea: that the best moments in life happen around a table, with good coffee in hand and great company by your side.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
