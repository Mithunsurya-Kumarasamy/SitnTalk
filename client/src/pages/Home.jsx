import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { Coffee, Utensils, Users } from 'lucide-react';
import ScrollVideoBackground from '../components/ScrollVideoBackground';
import About from './About';
import Menu from './Menu';
import Gallery from './Gallery';
import Contact from './Contact';

const Home = () => {
  const experiences = [
    { icon: <Coffee size={32} />, title: 'CRAFTED COFFEE', desc: 'Freshly prepared coffee made with carefully selected beans.' },
    { icon: <Utensils size={32} />, title: 'GOOD FOOD', desc: 'Comforting café favourites made for every kind of break.' },
    { icon: <Users size={32} />, title: 'REAL CONVERSATIONS', desc: 'A space designed for conversations that matter.' },
  ];

  const signatureItems = [
    { name: 'Classic Cappuccino', price: '₹180' },
    { name: 'Caramel Latte', price: '₹210' },
    { name: 'Mocha', price: '₹220' },
    { name: 'Cold Brew', price: '₹190' },
    { name: 'Hazelnut Latte', price: '₹230' },
    { name: 'Chocolate Croissant', price: '₹160' }
  ];

  const reviews = [
    { text: "Beautiful ambience, really good coffee and a perfect place to spend an evening.", author: "Arjun" },
    { text: "The cappuccino was excellent and the atmosphere was even better.", author: "Priya" },
    { text: "One of those cafés where you sit down for coffee and accidentally stay for three hours.", author: "Karthik" }
  ];

  return (
    <div className="w-full relative min-h-[300vh]">
      <ScrollVideoBackground 
        videoSrc="/videos/sitntalk-bg.mp4" 
        overlayColor="rgba(28, 25, 23, 0.45)" 
        timeline={[
          { id: 'hero', time: 0.0 },
          { id: 'about', time: 2.5 },
          { id: 'menu', time: 3.5 },
          { id: 'gallery', time: 6.8 },
          { id: 'reservation', time: 8.3 },
          { id: 'bottom', time: 10.0 }
        ]}
      />

      <div className="relative z-10">
      {/* SECTION 1 - HERO */}
      <section id="hero" className="relative min-h-screen w-full flex items-start md:items-center justify-center flex-col text-center px-4 pt-32 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto w-full"
        >
          <h1 className="text-[clamp(3.5rem,12vw,8rem)] font-serif font-bold text-cafe-cream mb-4 tracking-tight drop-shadow-xl leading-none">
            SITNTALK
          </h1>
          <h2 className="text-[clamp(1rem,4vw,1.875rem)] text-cafe-caramel font-light tracking-widest uppercase mb-6">
            Premium Café
          </h2>
          <p className="text-[clamp(1.25rem,5vw,2.25rem)] text-white font-serif italic mb-8 drop-shadow-md">
            "Where conversations begin."
          </p>
          <p className="text-[clamp(1rem,3.5vw,1.25rem)] text-cafe-cream/90 mb-10 font-light tracking-wide max-w-md mx-auto drop-shadow-md">
            Coffee, conversations and moments worth staying for.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-4 w-full px-4 sm:px-0">
            <Button to="/menu" variant="primary" className="w-full sm:w-auto text-sm md:text-base px-8 py-4 bg-cafe-caramel text-white hover:bg-opacity-90 border-none rounded-none tracking-widest uppercase min-h-[48px] flex items-center justify-center">
              Explore Menu
            </Button>
            <Button to="/reservation" variant="secondary" className="w-full sm:w-auto text-sm md:text-base px-8 py-4 bg-transparent text-cafe-cream border border-cafe-cream hover:bg-cafe-cream hover:text-cafe-charcoal rounded-none tracking-widest uppercase transition-all duration-300 min-h-[48px] flex items-center justify-center">
              Book a Table
            </Button>
          </div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-cafe-cream opacity-70"
        >
          <div className="text-[10px] md:text-xs uppercase tracking-widest mb-2 text-center">Scroll</div>
          <div className="w-[1px] h-[40px] md:h-[50px] bg-cafe-cream/50 mx-auto">
            <motion.div 
              animate={{ y: [0, 40, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-[1px] h-1/2 bg-cafe-cream"
            />
          </div>
        </motion.div>
      </section>

      {/* NEW SPA SECTIONS */}
      <About />
      <Menu />
      <Gallery />
      <Contact />

      {/* SECTION 6 - RESERVATION CTA */}
      <section id="reservation" className="relative w-full flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-gradient-to-t from-cafe-charcoal/80 to-transparent">
        <div className="max-w-3xl mx-auto w-full text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[clamp(2.5rem,8vw,4rem)] font-serif font-bold text-cafe-cream mb-6 drop-shadow-lg leading-tight">Your Table Is Waiting.</h2>
            <p className="text-[clamp(1.125rem,4vw,1.5rem)] text-cafe-cream/90 mb-10 font-light tracking-wide max-w-lg mx-auto drop-shadow-md">
              Come for the coffee. Stay for the moments.
            </p>
            <Button to="/reservation" variant="primary" className="text-sm md:text-base px-12 py-4 bg-cafe-caramel text-white hover:bg-opacity-90 border-none rounded-none tracking-widest uppercase shadow-xl transition-all duration-300 min-h-[48px] inline-flex items-center justify-center">
              Book a Table
            </Button>
          </motion.div>
        </div>
      </section>
      
      </div>
    </div>
  );
};

export default Home;
