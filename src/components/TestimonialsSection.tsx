import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { reviews } from '../utils/dummyData';

export default function TestimonialsSection() {
  return (
    <section className="py-32 bg-matte-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-turmeric/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">Family Secrets, <span className="italic text-turmeric font-light">Shared</span></h2>
          <p className="text-gray-400">What our extended family of customers says</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl relative group hover:bg-white/10 transition-colors"
            >
              <Quote className="text-turmeric/20 absolute top-6 right-6 w-12 h-12 rotate-180 transition-transform group-hover:scale-110" />
              
              <div className="flex items-center gap-4 mb-6">
                <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full object-cover border-2 border-turmeric/50" />
                <div>
                  <h4 className="font-playfair text-lg text-white font-medium">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.location}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, idx) => (
                  <span key={idx} className="text-mango text-sm">★</span>
                ))}
              </div>
              
              <p className="text-sm text-gray-300 leading-relaxed italic">"{review.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}