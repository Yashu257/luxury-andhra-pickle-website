import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-chili/5 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="space-y-6">
            <h3 className="font-playfair text-3xl font-bold text-white">
              Satyabhama<span className="text-turmeric">.</span>
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Authentic handcrafted Andhra pickles bringing the warmth, tradition, and bold flavors of our ancestral kitchens straight to your table.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Mail size={18} className="text-gray-300" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Phone size={18} className="text-gray-300" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <MapPin size={18} className="text-gray-300" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-playfair text-xl mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/shop" className="hover:text-turmeric transition-colors">Shop All</Link></li>
              <li><Link to="/categories" className="hover:text-turmeric transition-colors">Categories</Link></li>
              <li><Link to="/story" className="hover:text-turmeric transition-colors">Our Story</Link></li>
              <li><Link to="/delivery" className="hover:text-turmeric transition-colors">Track Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-xl mb-6 text-white">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/contact" className="hover:text-turmeric transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-turmeric transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-turmeric transition-colors">Shipping Policy</Link></li>
              <li><Link to="/returns" className="hover:text-turmeric transition-colors">Returns & Refunds</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-xl mb-6 text-white">Join The Family</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe for exclusive offers, secret recipes, and new launch updates.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-turmeric transition-colors"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-turmeric rounded text-matte-black flex items-center justify-center hover:bg-white transition-colors"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Satyabhama Pickles. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}