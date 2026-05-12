import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="pt-24">
      <section className="relative px-8 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-magenta/10 text-brand-magenta rounded-full text-[10px] uppercase font-bold tracking-[0.2em]"
            >
              <Sparkles className="w-3 h-3" />
              Your Personal AI Stylist
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl lg:text-8xl font-serif text-brand-purple leading-[1.1]"
            >
              Find Your Perfect <br /> Outfit with <span className="italic">AI</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-brand-purple/60 max-w-xl leading-relaxed"
            >
              Experience curated elegance tailored to your unique silhouette and style preferences. Your digital concierge for a sophisticated wardrobe.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex-1 relative aspect-[4/5] w-full max-w-lg rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Fashion Model"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 glass-morphism p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center">
                  <Sparkles className="text-white w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-brand-purple uppercase">AI Recommendation</span>
              </div>
              <p className="text-sm text-brand-purple italic leading-relaxed">
                "A tailored blazer with silk trousers — Perfect for your morning boardroom presentation."
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};