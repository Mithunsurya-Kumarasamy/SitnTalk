import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { Coffee, Utensils, Users } from 'lucide-react';
import RevealText from '../components/RevealText';
import CanvasScrollBackground from '../components/CanvasScrollBackground';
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
    <div className="w-full relative min-h-[300vh] bg-cafe-charcoal">
      
      <CanvasScrollBackground 
        frameCount={240}
        imagePathPrefix="/images/Final/sitntalk-bg_gwr_video_mvp_"
        imageExtension=".jpg"
        startIndex={1}
        padLength={6}
      />


      <div className="relative z-10">
      {/* SECTION 1 - HERO */}
      <section id="hero" className="relative min-h-[100svh] w-full flex flex-col items-center justify-center text-center px-4 md:px-8 py-20">
        <div className="flex-grow flex flex-col items-center justify-center w-full max-w-4xl mx-auto mt-12 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="w-full"
          >
            <RevealText 
              text="SITnTALK"
              className="text-[clamp(3rem,12vw,8rem)] font-serif font-bold text-cafe-cream tracking-tight drop-shadow-xl leading-none block mb-8 md:mb-12"
              type="chars"
              staggerDuration={0.08}
              delay={0.2}
            />
            <RevealText 
              text='"Where conversations begin."'
              className="text-[clamp(1.25rem,5vw,2.25rem)] text-white font-serif italic mb-6 md:mb-8 drop-shadow-md block"
              type="words"
              staggerDuration={0.06}
              delay={1.2}
            />
            <p className="text-[clamp(1rem,3.5vw,1.25rem)] text-cafe-cream/90 mb-8 md:mb-10 font-light tracking-wide max-w-md mx-auto drop-shadow-md px-2">
              Coffee, conversations and moments worth staying for.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-4 w-full">
              <Button to="/menu" variant="accent" className="w-full sm:w-auto text-sm md:text-base px-8 md:px-10 py-4 !rounded-md tracking-widest uppercase min-h-[48px] flex items-center justify-center shadow-lg transition-transform hover:scale-105">
                Explore Menu
              </Button>
              <a 
                href="/reservation" 
                className="w-full sm:w-auto text-sm md:text-base px-8 md:px-10 py-4 bg-transparent text-cafe-cream border border-cafe-cream hover:bg-cafe-cream hover:text-cafe-charcoal rounded-md tracking-widest uppercase transition-all duration-300 min-h-[48px] flex items-center justify-center shadow-lg hover:scale-105"
              >
                Book a Table
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Creative Scroll indicator - Mouse outline with scrolling wheel */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-cafe-cream opacity-80 flex flex-col items-center mt-8 pb-4"
        >
          <div className="w-[26px] h-[42px] border-2 border-cafe-cream/70 rounded-full flex justify-center p-2 mb-3 shadow-lg backdrop-blur-sm">
            <motion.div 
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-[3px] h-[6px] bg-cafe-cream rounded-full"
            />
          </div>
          <div className="text-[9px] uppercase tracking-[0.3em] font-light opacity-60">Discover</div>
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
            <RevealText 
              text="Your Table Is Waiting."
              className="text-[clamp(2.5rem,8vw,4rem)] font-serif font-bold text-cafe-cream mb-6 drop-shadow-lg leading-tight block"
              type="words"
              staggerDuration={0.08}
            />
            <p className="text-[clamp(1.125rem,4vw,1.5rem)] text-cafe-cream/90 mb-10 font-light tracking-wide max-w-lg mx-auto drop-shadow-md">
              Come for the coffee. Stay for the moments.
            </p>
            <a 
              href="/reservation" 
              className="w-full sm:w-auto text-sm md:text-base px-12 py-4 bg-cafe-caramel text-white hover:bg-white hover:text-cafe-charcoal rounded-md tracking-widest uppercase shadow-xl transition-all duration-300 min-h-[48px] inline-flex items-center justify-center"
            >
              Book a Table
            </a>
          </motion.div>
        </div>
      </section>
      
      </div>
    </div>
  );
};

export default Home;
