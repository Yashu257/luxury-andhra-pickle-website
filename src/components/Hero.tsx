import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      
      {/* Background with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-cinematic z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2500&auto=format&fit=crop"
          alt="Traditional Indian Spices"
          className="w-full h-full object-cover opacity-80 scale-105 transform origin-center"
        />
        
        {/* Animated Particles Simulation (Using static absolute elements for now) */}
        <div className="absolute inset-0 z-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse mix-blend-overlay pointer-events-none"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-turmeric animate-pulse"></span>
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-gray-300">
            Heritage Recipe
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-white leading-[1.1] mb-8 max-w-5xl"
        >
          Authentic Andhra Pickles <br />
          <span className="italic font-light text-gradient">Delivered To Your Doorstep</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12 font-light"
        >
          Handcrafted with traditional recipes, bold Guntur spices, and homemade love from authentic Andhra kitchens.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link to="/shop" className="group relative px-8 py-4 bg-turmeric text-matte-black font-semibold uppercase tracking-wider text-sm overflow-hidden flex items-center gap-2 transition-all hover:scale-105 rounded-none">
            <span className="relative z-10">Shop Now</span>
            <ChevronRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
          </Link>
          
          <Link to="/story" className="group flex items-center gap-4 text-white hover:text-turmeric transition-colors">
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:border-turmeric transition-colors">
              <Play size={16} className="ml-1" fill="currentColor" />
            </div>
            <span className="uppercase tracking-widest text-sm font-medium">Explore Our Story</span>
          </Link>
        </motion.div>

      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-medium rotate-90 mb-8">Scroll</span>
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-full bg-turmeric"
          />
        </div>
      </motion.div>

    </div>
  );
}