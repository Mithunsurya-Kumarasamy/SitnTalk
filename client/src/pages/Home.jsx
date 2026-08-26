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
      <ScrollVideoBackground videoSrc="/videos/sitntalk-bg.mp4" overlayColor="rgba(28, 25, 23, 0.45)" />

      <div className="relative z-10">
      {/* SECTION 1 - HERO */}
      <section className="relative min-h-screen w-full flex items-center justify-center flex-col text-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-serif font-bold text-cafe-cream mb-4 tracking-tight drop-shadow-xl">
            SITNTALK
          </h1>
          <h2 className="text-lg sm:text-xl md:text-3xl text-cafe-caramel font-light tracking-widest uppercase mb-6">
            Premium Café
          </h2>
          <p className="text-xl sm:text-2xl md:text-4xl text-white font-serif italic mb-8">
            "Where conversations begin."
          </p>
          <p className="text-base sm:text-lg md:text-xl text-cafe-cream/80 mb-12 font-light tracking-wide">
            Coffee, conversations and moments worth staying for.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button to="/menu" variant="primary" className="text-lg px-8 py-3 bg-cafe-caramel text-white hover:bg-opacity-90 border-none rounded-none tracking-widest uppercase text-sm">
              Explore Menu
            </Button>
            <Button to="/reservation" variant="secondary" className="text-lg px-8 py-3 bg-transparent text-cafe-cream border border-cafe-cream hover:bg-cafe-cream hover:text-cafe-charcoal rounded-none tracking-widest uppercase text-sm transition-all duration-300">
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
          <div className="text-xs uppercase tracking-widest mb-2 text-center">Scroll</div>
          <div className="w-[1px] h-[50px] bg-cafe-cream/50 mx-auto">
            <motion.div 
              animate={{ y: [0, 50, 0] }}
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
      <section className="relative min-h-[50vh] w-full flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-3xl mx-auto w-full text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-cafe-cream mb-8 drop-shadow-lg">Your Table Is Waiting.</h2>
            <Button to="/reservation" variant="primary" className="text-lg px-12 py-4 bg-cafe-caramel text-white hover:bg-opacity-90 border-none rounded-none tracking-widest uppercase shadow-xl transition-all duration-300">
              Reserve Now
            </Button>
          </motion.div>
        </div>
      </section>
      
      </div>
    </div>
  );
};

export default Home;
