import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

const About = () => {
  const images = {
    hero: '/images/photo-1559925393-8be0ec4767c8.jpg',
    story: '/images/photo-1445116572660-236099ec97a0.jpg',
    space: '/images/photo-1554118811-1e0d58224f24.jpg'
  };

  return (
    <div id="about" className="w-full pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={images.hero} alt="Cafe Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-cafe-charcoal/70"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-cafe-cream mb-6 leading-tight"
          >
            A Place Made for Conversations.
          </motion.h1>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <SectionHeading title="Our Story" className="!text-left !mb-8" subtitle="About Us" />
            <div className="bg-black/60 p-8 rounded-md text-cafe-cream border border-white/10 shadow-xl">
              <p className="text-lg mb-6 leading-relaxed">
                sitNtalk started with a simple idea: that the best moments in life happen around a table, with good coffee in hand and great company by your side.
              </p>
              <p className="text-lg leading-relaxed">
                We wanted to create a space that felt like an extension of your own living room—a place where you could escape the rush of the city, settle into a comfortable chair, and let the hours pass by in meaningful conversation or quiet reflection.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="bg-black/60 p-2 rounded-md shadow-xl border border-white/20">
              <img src={images.story} alt="Barista making coffee" className="w-full h-auto rounded-sm" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-black/80 text-cafe-cream px-4 sm:px-6 lg:px-8 border-y border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading title="What We Believe" subtitle="Our Philosophy" className="text-cafe-cream" />
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-serif font-semibold mb-8 text-cafe-caramel">SIT. SIP. TALK.</h3>
            <p className="text-xl md:text-2xl font-light leading-relaxed mb-12">
              We believe that a cafe should be more than just a place to get caffeine. It should be a sanctuary, a creative hub, and a community gathering spot. We source our beans ethically, prepare our food with care, and design our space to foster connection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Space */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row-reverse gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <SectionHeading title="Our Space" className="!text-left !mb-8" subtitle="The Vibe" />
            <div className="bg-black/60 p-8 rounded-md text-cafe-cream border border-white/10 shadow-xl">
              <p className="text-lg mb-6 leading-relaxed">
                Every detail of sitNtalk has been thoughtfully designed to make you feel at ease. From the warm, ambient lighting to the carefully selected music, we've crafted an environment that encourages you to slow down.
              </p>
              <p className="text-lg leading-relaxed">
                Whether you need a quiet corner to focus on work or a large communal table to gather with friends, you'll find the perfect spot waiting for you.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="bg-black/60 p-2 rounded-md shadow-xl border border-white/20">
              <img src={images.space} alt="Cafe seating area" className="w-full h-auto rounded-sm" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
