import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { Coffee, Briefcase, Users, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Image config as requested
  const images = {
    hero: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop',
    about: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2070&auto=format&fit=crop',
    featured: [
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=2000&auto=format&fit=crop'
    ],
    galleryPreview: [
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&q=80',
      'https://images.unsplash.com/photo-1507133750073-6330058e1781?w=500&q=80',
      'https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=500&q=80',
      'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=500&q=80',
    ]
  };

  const experiences = [
    { icon: <Coffee size={32} />, title: 'Coffee & Conversations', desc: 'A comfortable place to catch up with friends.' },
    { icon: <Briefcase size={32} />, title: 'Work & Study', desc: 'A relaxed environment to focus and get things done.' },
    { icon: <Heart size={32} />, title: 'Chill & Unwind', desc: 'Slow down and enjoy your time.' },
    { icon: <Users size={32} />, title: 'Meet & Connect', desc: 'A place where new conversations can begin.' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={images.hero} alt="sitNtalk Cafe" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-cafe-charcoal/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-cafe-cream mb-6 tracking-tight"
          >
            SIT. SIP. TALK.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cafe-beige mb-4 font-light"
          >
            Good coffee. Great food. Better conversations.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cafe-cream/80 mb-10 max-w-lg mx-auto"
          >
            A cozy space to connect, create, work, and unwind.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button to="/menu" variant="primary" className="text-lg">Explore Menu</Button>
            <Button to="/reservation" variant="secondary" className="border-cafe-cream text-cafe-cream hover:bg-cafe-cream hover:text-cafe-charcoal text-lg">Reserve a Table</Button>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cafe-cream z-10"
        >
          <div className="w-[30px] h-[50px] border-2 border-cafe-cream/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-cafe-cream rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Brand Introduction */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <SectionHeading title="More Than Just a Café." subtitle="Our Story" className="!text-left !mb-8" />
            <p className="text-lg text-cafe-charcoal/80 mb-6 leading-relaxed">
              sitNtalk is a place built around good conversations, comforting food, great coffee, and the people you share them with.
            </p>
            <p className="text-lg text-cafe-charcoal/80 mb-8 leading-relaxed">
              Whether you're catching up with friends, working on your next big idea, studying, or simply taking a break, there's always a seat waiting for you.
            </p>
            <Button to="/about" variant="secondary">Discover Our Philosophy</Button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
              <img src={images.about} alt="People talking in cafe" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-cafe-beige -z-10 rounded-2xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-cafe-caramel -z-10 rounded-2xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Featured Menu & Signature Items Combined (Static for now) */}
      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="sitNtalk Favourites" subtitle="Signature Items" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((item, index) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={images.featured[index]} alt="Featured coffee" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-cafe-caramel text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Favourite
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <p className="text-cafe-caramel text-sm font-semibold mb-2 uppercase tracking-wide">Coffee</p>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif text-2xl font-bold text-cafe-charcoal">Caramel Macchiato</h3>
                    <span className="font-medium text-lg text-cafe-charcoal">₹ 240</span>
                  </div>
                  <p className="text-gray-600 line-clamp-2">Rich espresso, vanilla syrup, and steamed milk topped with caramel drizzle.</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center">
            <Button to="/menu" variant="primary">View Full Menu</Button>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-cafe-charcoal text-cafe-cream px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Come for the Coffee. Stay for the Conversation." className="text-cafe-cream" subtitle="The Experience" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cafe-caramel/20 text-cafe-caramel mb-6">
                  {exp.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{exp.title}</h3>
                <p className="text-cafe-beige/80 text-sm leading-relaxed">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeading title="A Little Look Inside." subtitle="Gallery Preview" />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {images.galleryPreview.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-xl overflow-hidden aspect-square ${idx === 0 || idx === 3 ? 'md:col-span-2 md:aspect-[2/1]' : ''}`}
            >
              <img src={src} alt={`Gallery ${idx}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-pointer" />
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <Button to="/gallery" variant="secondary">View Full Gallery</Button>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-32 relative flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src={images.hero} alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-cafe-charcoal/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-cafe-cream mb-6">Save Yourself a Seat.</h2>
          <p className="text-xl text-cafe-beige mb-10 font-light">Good conversations deserve a good table.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button to="/reservation" variant="accent" className="text-lg px-8">Reserve a Table</Button>
            <Button to="/contact" variant="secondary" className="border-cafe-cream text-cafe-cream hover:bg-cafe-cream hover:text-cafe-charcoal text-lg">Contact Us</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
