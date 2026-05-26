import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import GhostButton from '../ui/GhostButton';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Cabins', path: '/cabins' },
  { name: 'About', path: '/about' },
  { name: 'Reserve', path: '/reserve' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ease-luxury ${
          isScrolled
            ? 'bg-mahogany/95 backdrop-blur-nav border-b border-gold-true/20 py-4 shadow-gold'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <NavLink
            to="/"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Taj Dabar Home"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-8 h-8 text-gold-true fill-current transition-transform duration-500 group-hover:rotate-12"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C12 2 9 8 9 12C9 15 10.5 17 12 17C13.5 17 15 15 15 12C15 8 12 2 12 2Z" />
              <path
                d="M12 7C9.5 9 6 13 6 16C6 18.5 8 20 10 20C11.5 20 12 19 12 19C12 19 12.5 20 14 20C16 20 18 18.5 18 16C18 13 14.5 9 12 7Z"
                fill="#C9A84C"
                fillOpacity="0.8"
              />
              <path
                d="M12 12C10 13.5 4 17 4 19.5C4 21 6 22 7.5 22C9.5 22 11.5 21 12 20C12.5 21 14.5 22 16.5 22C18 22 20 21 20 19.5C20 17 14 13.5 12 12Z"
                fill="#C9A84C"
                fillOpacity="0.6"
              />
            </svg>
            <span className="font-accent text-lg md:text-xl text-gold-true tracking-[0.2em] transition-colors duration-300 group-hover:text-gold-bright">
              TAJ DABAR
            </span>
          </NavLink>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={`relative py-2 font-clean text-xs lg:text-sm text-ivory tracking-[0.25em] uppercase transition-colors duration-300 hover:text-gold-bright focus:outline-none ${
                    isActive ? 'text-gold-true' : ''
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-true"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Reserve Button (Desktop) */}
          <div className="hidden md:block">
            <GhostButton
              onClick={() => navigate('/reserve')}
              className="!px-6 !py-3 text-xs"
            >
              Reserve a Table
            </GhostButton>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="block md:hidden text-gold-true hover:text-gold-bright p-2 focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-obsidian/98 z-[200] flex flex-col justify-center items-center md:hidden"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-gold-true hover:text-gold-bright p-2 focus:outline-none"
              aria-label="Close menu"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="mb-12 flex flex-col items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-gold-true fill-current">
                <path d="M12 2C12 2 9 8 9 12C9 15 10.5 17 12 17C13.5 17 15 15 15 12C15 8 12 2 12 2Z" />
                <path
                  d="M12 7C9.5 9 6 13 6 16C6 18.5 8 20 10 20C11.5 20 12 19 12 19C12 19 12.5 20 14 20C16 20 18 18.5 18 16C18 13 14.5 9 12 7Z"
                  fill="#C9A84C"
                  fillOpacity="0.8"
                />
                <path
                  d="M12 12C10 13.5 4 17 4 19.5C4 21 6 22 7.5 22C9.5 22 11.5 21 12 20C12.5 21 14.5 22 16.5 22C18 22 20 21 20 19.5C20 17 14 13.5 12 12Z"
                  fill="#C9A84C"
                  fillOpacity="0.6"
                />
              </svg>
              <h2 className="font-accent text-xl text-gold-true tracking-widest mt-2">TAJ DABAR</h2>
            </div>

            {/* Menu Links */}
            <motion.nav
              initial="closed"
              animate="open"
              variants={{
                open: {
                  transition: { staggerChildren: 0.08 }
                }
              }}
              className="flex flex-col items-center gap-6 w-full max-w-[280px]"
            >
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <React.Fragment key={link.name}>
                    <motion.div
                      variants={{
                        closed: { opacity: 0, y: 15 },
                        open: { opacity: 1, y: 0 }
                      }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="w-full text-center"
                    >
                      <NavLink
                        to={link.path}
                        className={`font-royal italic text-3xl text-ivory hover:text-gold-bright tracking-wide block py-2 ${
                          isActive ? 'text-gold-true font-semibold' : ''
                        }`}
                      >
                        {link.name}
                      </NavLink>
                    </motion.div>
                    {/* Divider */}
                    <div className="w-12 h-[1px] bg-gold-true/20" />
                  </React.Fragment>
                );
              })}
              
              {/* Mobile CTA */}
              <motion.div
                variants={{
                  closed: { opacity: 0, y: 15 },
                  open: { opacity: 1, y: 0 }
                }}
                className="w-full mt-4"
              >
                <GhostButton
                  onClick={() => navigate('/reserve')}
                  className="w-full"
                >
                  Reserve a Table
                </GhostButton>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
