import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import StorySection from '../components/StorySection';
import TestimonialsSection from '../components/TestimonialsSection';
import { products } from '../utils/dummyData';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="bg-matte-black w-full min-h-screen">
      <Hero />
      
      {/* Featured Collection */}
      <section className="py-32 relative z-10 bg-matte-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <motion.span 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="text-turmeric text-xs uppercase tracking-[0.2em] font-medium mb-4 block"
              >
                Our Signature Range
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl font-playfair font-bold text-white"
              >
                The Andhra <span className="italic font-light text-gradient">Classics</span>
              </motion.h2>
            </div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <Link to="/shop" className="group flex items-center gap-2 text-sm text-gray-300 hover:text-turmeric transition-colors uppercase tracking-widest">
                <span>View All Pickles</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StorySection />
      
      {/* Non-Veg Collection */}
      <section className="py-32 relative z-10 bg-[#080808] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
              Premium <span className="italic font-light text-chili">Non-Veg</span> Selection
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Authentic Godavari and Guntur style meat & seafood pickles, crafted with cold-pressed oils and fiery spices.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {products.filter(p => p.category === 'Non-Vegetarian').map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      
      {/* Delivery Banner */}
      <section className="py-32 relative overflow-hidden bg-turmeric border-y border-white/5">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/woven-light.png')] opacity-20 mix-blend-multiply pointer-events-none"></div>
        
        {/* Animated Map Line Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1000 400" preserveAspectRatio="none">
            <motion.path 
              d="M 0 200 Q 250 100 500 200 T 1000 200" 
              fill="none" 
              stroke="black" 
              strokeWidth="4"
              strokeDasharray="20, 20"
              initial={{ strokeDashoffset: 1000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-20 h-20 bg-matte-black rounded-full flex items-center justify-center mb-8 shadow-2xl"
          >
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 22h14"/>
                <path d="M5 2h14"/>
                <path d="M17 22V2h-10v20"/>
                <path d="M12 7v.01"/>
                <path d="M12 12v.01"/>
                <path d="M12 17v.01"/>
             </svg>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-playfair font-bold text-matte-black mb-6">
            From Our Kitchen to <span className="italic font-light">Yours</span>
          </h2>
          <p className="text-matte-black/80 font-medium mb-10 max-w-xl text-lg">
            We deliver securely packed, leak-proof artisanal jars anywhere in India within 3-5 business days. Experience the authentic taste of Andhra heritage without compromise.
          </p>
          <Link to="/shop">
            <button className="px-10 py-5 bg-matte-black text-white uppercase tracking-widest text-sm font-semibold hover:bg-black transition-all shadow-2xl hover:shadow-[0_0_40px_rgba(0,0,0,0.3)] hover:-translate-y-1 transform duration-300">
              Track Our Journey
            </button>
          </Link>
        </div>
      </section>

    </main>
  );
}