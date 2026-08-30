import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, User } from 'lucide-react';
import Button from './Button';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { name: 'Home', path: '/#home' },
  { name: 'Menu', path: '/#menu' },
  { name: 'About', path: '/#about' },
  { name: 'Gallery', path: '/#gallery' },
  { name: 'Contact', path: '/#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  // Intelligently track scroll direction using Framer Motion
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    
    // Always show at the very top
    if (latest <= 50) {
      setIsScrolled(false);
      setHidden(false);
      return;
    }
    
    setIsScrolled(true);
    
    // Calculate the difference in scroll
    const diff = latest - previous;
    
    // Ignore micro-bounces (from Lenis smooth scroll inertia) by enforcing a minimum threshold
    if (Math.abs(diff) > 4) {
      // If scrolling down significantly, hide navbar. If scrolling up significantly, show it.
      if (diff > 0 && latest > 150) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    }
  });

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    
    // Handle smooth scrolling if there's a hash
    if (location.hash) {
      const id = location.hash.replace('#', '');
      
      // Polling mechanism to wait for the element to render on the homepage
      let attempts = 0;
      const maxAttempts = 20; // 20 * 50ms = 1000ms max wait
      
      const scrollInterval = setInterval(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          clearInterval(scrollInterval);
        }
        
        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(scrollInterval);
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const isDarkTopPage = ['/', '/login', '/register', '/forgot-password', '/reservation'].includes(location.pathname) || location.pathname.startsWith('/reset-password');
  
  // Dynamic text color based on route and scroll
  const navTextColor = (isDarkTopPage && !isScrolled) ? 'text-cafe-cream' : 'text-cafe-charcoal';
  const logoColor = (isDarkTopPage && !isScrolled) ? 'text-cafe-cream' : 'text-cafe-charcoal';

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-150%" }
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled ? 'top-4 px-4' : 'top-0 px-0'
        }`}
      >
        <div className={`max-w-7xl mx-auto flex justify-between items-center transition-all duration-500 ${
          isScrolled 
            ? 'bg-cafe-cream/90 backdrop-blur-md shadow-lg border border-white/40 py-3 px-6 rounded-full' 
            : 'bg-transparent border-transparent py-6 px-4 sm:px-6 lg:px-8 rounded-none'
        }`}>
          {/* Logo */}
          <Link to="/" className={`text-2xl font-serif font-bold ${logoColor} z-50 transition-colors duration-500`}>
            SIT<span className="lowercase">n</span>TALK
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-cafe-caramel ${
                  location.hash === link.path.replace('/', '') ? 'text-cafe-caramel' : navTextColor
                }`}
              >
                {link.name}
              </a>
            ))}
            
            <div className="relative">
              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center gap-2 text-sm font-medium uppercase tracking-wide transition-colors hover:text-cafe-caramel ${navTextColor}`}
                  >
                    <User size={16} /> Account
                  </button>
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-4 w-48 bg-white rounded-sm shadow-xl py-2 border border-gray-100 flex flex-col">
                      <div className="px-4 py-2 border-b border-gray-100 text-sm text-gray-500">
                        Signed in as <br/><strong className="text-cafe-charcoal truncate block">{user.name}</strong>
                      </div>
                      {user.role === 'admin' && (
                        <Link to="/admin/dashboard" className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Admin Dashboard</Link>
                      )}
                      <button onClick={handleLogout} className="px-4 py-2 text-sm text-left text-red-600 hover:bg-gray-50 w-full">Logout</button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className={`flex items-center gap-2 text-sm font-medium uppercase tracking-wide transition-colors hover:text-cafe-caramel ${navTextColor}`}>
                  <User size={16} /> Login
                </Link>
              )}
            </div>

            <Button to="/reservation" variant="primary" className={`px-6 py-2.5 text-xs tracking-widest uppercase ${(!isScrolled && isDarkTopPage) ? 'bg-white !text-cafe-charcoal hover:bg-cafe-cream' : ''}`}>
              Reserve a Table
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden z-50 focus:outline-none ${mobileMenuOpen ? 'text-cafe-charcoal' : logoColor}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cafe-cream pt-28 px-6 flex flex-col h-screen overflow-y-auto"
          >
            <nav className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-serif font-medium uppercase tracking-widest ${
                    location.hash === link.path.replace('/', '') ? 'text-cafe-caramel' : 'text-cafe-charcoal'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              
              <div className="h-px w-16 bg-gray-300 mx-auto my-4"></div>
              
              {user ? (
                <>
                  <div className="text-gray-500 text-sm">Signed in as {user.name}</div>
                  {user.role === 'admin' && (
                    <Link to="/admin/dashboard" className="text-lg font-medium text-cafe-charcoal uppercase tracking-widest">Admin Dashboard</Link>
                  )}
                  <button onClick={handleLogout} className="text-lg font-medium text-red-600 uppercase tracking-widest">Logout</button>
                </>
              ) : (
                <Link to="/login" className="text-lg font-medium text-cafe-charcoal uppercase tracking-widest">Login</Link>
              )}
              
              <div className="pt-8 pb-12">
                <Button to="/reservation" variant="primary" className="w-full text-lg py-4 tracking-widest uppercase">
                  Reserve a Table
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
