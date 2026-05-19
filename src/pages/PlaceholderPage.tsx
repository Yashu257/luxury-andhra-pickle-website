import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export default function PlaceholderPage() {
  const { pathname } = useLocation();
  const pageName = pathname.substring(1).replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <main className="min-h-screen bg-matte-black flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2000&auto=format&fit=crop"
          alt="Background" 
          className="w-full h-full object-cover opacity-20 sepia-[.5]"
        />
        <div className="absolute inset-0 bg-cinematic"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-turmeric text-sm uppercase tracking-[0.2em] font-medium mb-4 block">
            Coming Soon
          </span>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-6">
            {pageName || 'Page'}
          </h1>
          <p className="text-gray-400 text-lg">
            We are currently handcrafting this experience for you. Please check back soon.
          </p>
        </motion.div>
      </div>
    </main>
  );
}