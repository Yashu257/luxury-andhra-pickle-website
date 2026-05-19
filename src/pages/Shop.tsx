import { motion } from 'framer-motion';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../utils/dummyData';
import { Filter, SlidersHorizontal } from 'lucide-react';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Vegetarian', 'Non-Vegetarian', 'Spicy Specials'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : activeCategory === 'Spicy Specials' 
      ? products.filter(p => p.spiceLevel === 'Extreme' || p.spiceLevel === 'High')
      : products.filter(p => p.category === activeCategory);

  return (
    <main className="bg-matte-black min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-white/10 pb-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-4">
              Our <span className="italic font-light text-gradient">Collection</span>
            </h1>
            <p className="text-gray-400 max-w-xl">Explore our range of authentic, handcrafted Andhra pickles made with traditional family recipes.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full text-sm text-white hover:bg-white/5 transition-colors">
              <Filter size={16} />
              <span>Filter</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full text-sm text-white hover:bg-white/5 transition-colors">
              <SlidersHorizontal size={16} />
              <span>Sort By</span>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm tracking-wide transition-all ${
                activeCategory === cat 
                  ? 'bg-turmeric text-black font-medium shadow-[0_0_20px_rgba(251,191,36,0.2)]' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
}