import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    rating: number;
    image: string;
    spiceLevel: string;
    tag?: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative bg-[#0a0a0a] border border-white/5 p-4 flex flex-col rounded-xl overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(251,191,36,0.1)] hover:border-white/10"
    >
      {/* Image container */}
      <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 bg-black">
        {product.tag && (
          <div className="absolute top-3 left-3 z-20 px-3 py-1 bg-turmeric text-matte-black text-[10px] font-bold uppercase tracking-wider rounded-sm shadow-lg">
            {product.tag}
          </div>
        )}
        <button className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-chili">
          <Heart size={16} />
        </button>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Flame size={12} className={product.spiceLevel === 'Extreme' ? 'text-chili' : 'text-turmeric'} />
            <span>{product.spiceLevel} Spice</span>
          </div>
          <div className="text-xs text-gray-400 flex items-center gap-1">
            <span className="text-mango">★</span> {product.rating}
          </div>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-playfair text-xl text-white mb-2 group-hover:text-turmeric transition-colors">{product.name}</h3>
        </Link>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="font-inter text-lg text-white font-medium">₹{product.price}</span>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-turmeric hover:text-black transition-all rounded-md text-sm font-medium border border-white/10 group-hover:border-turmeric/50 text-white">
            <ShoppingCart size={14} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}