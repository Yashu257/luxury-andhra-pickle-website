import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'Categories', path: '/categories' },
  { name: 'Our Story', path: '/story' },
  { name: 'Delivery', path: '/delivery' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled ? 'py-4' : 'py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className={clsx(
            'flex items-center justify-between rounded-2xl px-6 py-4 transition-all duration-300',
            isScrolled ? 'glass shadow-2xl shadow-black/50' : 'bg-transparent'
          )}>
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 z-50">
              <span className="font-playfair text-2xl md:text-3xl font-bold tracking-wider text-white">
                Satyabhama<span className="text-turmeric">.</span>
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    'text-sm uppercase tracking-widest font-medium transition-colors hover:text-turmeric relative group',
                    location.pathname === link.path ? 'text-turmeric' : 'text-gray-300'
                  )}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-turmeric transition-all group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="hidden md:flex items-center gap-6 z-50">
              <button className="text-gray-300 hover:text-white transition-colors">
                <Search size={20} />
              </button>
              <button className="text-gray-300 hover:text-white transition-colors">
                <User size={20} />
              </button>
              <button className="text-gray-300 hover:text-white transition-colors relative">
                <ShoppingBag size={20} />
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-chili rounded-full text-[10px] flex items-center justify-center font-bold">
                  2
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-matte-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="font-playfair text-3xl text-white hover:text-turmeric transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}