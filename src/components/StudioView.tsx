import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Sparkles, RefreshCw, CheckCircle2, ArrowRight,
  Shirt, Briefcase, Footprints, Layers
} from 'lucide-react';
import { 
  generateTryOnImage,
  recommendOutfits, 
  BodyAnalysis 
} from '../services/apiService';
import { cn } from '../lib/utils';

interface ClothingItem {
  id: string;
  name: string;
  category: 'coat' | 'bag' | 'shoe' | 'top' | 'dress';
  price: string;
  image: string;
  description: string;
}

const CATEGORIES = [
  { id: 'coat', icon: Shirt, label: 'COATS' },
  { id: 'bag', icon: Briefcase, label: 'BAGS' },
  { id: 'shoe', icon: Footprints, label: 'SHOES' },
  { id: 'dress', icon: Layers, label: 'DRESSES' },
];

const MOCK_CLOTHING: ClothingItem[] = [
  { id: '1', name: 'Emerald Empire Silk Gown', category: 'dress', price: '$1,200', image: 'https://images.unsplash.com/photo-1595777457583-95e059d5314d?q=80&w=1936&auto=format&fit=crop', description: 'Emerald green silk floor-length gown with a luxury slit.' },
  { id: '2', name: 'Scarlet Royal Dress', category: 'dress', price: '$1,450', image: 'https://images.unsplash.com/photo-1518767271812-4330b356190d?q=80&w=2072&auto=format&fit=crop', description: 'Vibrant scarlet red silk gown with a long dramatic train.' },
  { id: '3', name: 'Onyx Tailored Blazer', category: 'coat', price: '$550', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2072&auto=format&fit=crop', description: 'Sharp tailored black blazer with peak lapels.' },
  { id: '4', name: 'Shimmer Gold Clutch', category: 'bag', price: '$890', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop', description: 'Luxury gold metallic clutch with leather lining.' },
];

interface StudioViewProps {
  avatarUrl: string;
  analysis: BodyAnalysis;
  originalImage: string;
  occasion: string;
  onQuotaError: () => void;
}

export const StudioView: React.FC<StudioViewProps> = ({ 
  avatarUrl, 
  analysis, 
  originalImage,
  occasion,
  onQuotaError
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('dress');
  const [currentAvatar, setCurrentAvatar] = useState(avatarUrl);
  const [overlayImageUrl, setOverlayImageUrl] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([]);
  const [isDressing, setIsDressing] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState<any[]>([]);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const overlayScale = analysis.bodyType?.toLowerCase().includes('athletic')
    ? 0.85
    : analysis.bodyType?.toLowerCase().includes('curvy')
    ? 1.0
    : 0.9;
  const overlayWidthPct = 72 * overlayScale;
  const overlayTopPct = analysis.height?.toLowerCase().includes('tall')
    ? 0.12
    : analysis.height?.toLowerCase().includes('short')
    ? 0.22
    : 0.18;

  useEffect(() => {
    const getRecs = async () => {
      try {
        const recs = await recommendOutfits(analysis, occasion);
        setAiRecommendations(recs);
      } catch (e: any) {
        console.error(e);
      }
    };
    getRecs();
  }, [analysis, occasion]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setRotation({ x: y * 5, y: x * 5 });
  };

  const handleTryOn = async (item: ClothingItem) => {
    const isSelected = selectedItems.find(i => i.id === item.id);
    let newSelection: ClothingItem[];
    
    if (isSelected) {
      newSelection = selectedItems.filter(i => i.id !== item.id);
    } else {
      newSelection = [...selectedItems.slice(-1), item];
    }
    
    setSelectedItems(newSelection);
    setOverlayImageUrl(newSelection.length ? item.image : null);
    setCurrentAvatar(avatarUrl);

    if (newSelection.length === 0) {
      setIsDressing(false);
      return;
    }

    setIsDressing(true);
    setQuotaExceeded(false);
    try {
      const originalBase64 = originalImage.includes(',') ? originalImage.split(',')[1] : null;
      const avatarBase64 = avatarUrl.includes(',') ? avatarUrl.split(',')[1] : null;

      if (!originalBase64 || !avatarBase64) {
        setTimeout(() => {
          setIsDressing(false);
        }, 400);
        return;
      }

      const itemToRender = newSelection[newSelection.length - 1];
      const result = await generateTryOnImage(originalBase64, avatarBase64, itemToRender.image, analysis);
      setCurrentAvatar(result);
    } catch (e: any) {
      console.error(e);
      const isQuotaError = e.message?.toLowerCase().includes('quota') || 
                          e.message?.toLowerCase().includes('429') ||
                          e.message?.includes('EXHAUSTED');
      const isImageError = e.message?.includes('IMAGE_NOT_SUPPORTED');
      
      if (isImageError) {
        alert('This model does not support image input. Please try again with a different image.');
      }
      
      if (isQuotaError) {
        setQuotaExceeded(true);
        onQuotaError();
      }
    } finally {
      setIsDressing(false);
    }
  };

  return (
    <div className="flex gap-8 h-[calc(100vh-140px)] overflow-hidden">
      {/* LEFT CATEGORIES */}
      <div className="w-20 flex flex-col gap-6 py-8 items-center glass-morphism rounded-[2.5rem]">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={cn(
              "p-4 rounded-2xl transition-all",
              selectedCategory === cat.id ? "bg-brand-purple text-white shadow-lg" : "text-brand-purple/40 hover:text-brand-purple hover:bg-brand-purple/5"
            )}
          >
            <cat.icon className="w-6 h-6 mb-1" />
            <span className="text-[6px] uppercase font-bold tracking-tighter block text-center">{cat.label}</span>
          </button>
        ))}
      </div>

       {/* CENTRAL: AVATAR VIEW */}
       <div 
         onMouseMove={handleMouseMove}
         onMouseLeave={() => setRotation({ x: 0, y: 0 })}
         className="flex-1 relative flex items-center justify-center bg-white rounded-[3.5rem] border border-brand-purple/5 overflow-hidden group cursor-move shadow-inner shadow-brand-purple/5"
       >
         <div className={`h-full w-full flex items-center justify-center p-12 perspective-2000 avatar-container ${isDressing ? 'dressing' : ''}`}>
           <div className="relative h-full w-full flex items-center justify-center">
             <img 
               src={currentAvatar} 
               alt="Avatar" 
               className={cn(
                 "h-full object-contain transition-all duration-700",
                 isDressing ? "opacity-30 blur-sm scale-95" : "drop-shadow-[0_20px_50px_rgba(131,24,67,0.15)]"
               )}
             />
             {overlayImageUrl && (
               <img
                 src={overlayImageUrl}
                 alt="Selected Garment"
                 className="pointer-events-none absolute transition-all duration-700"
                 style={{
                   width: `${overlayWidthPct}%`,
                   maxHeight: '80%',
                   top: `${overlayTopPct * 100}%`,
                   left: '50%',
                   transform: 'translateX(-50%)',
                   opacity: 0.95,
                   mixBlendMode: 'multiply',
                   filter: 'brightness(0.95) saturate(1.05)',
                 }}
               />
             )}
           </div>
         </div>

           {isDressing && (
             <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-sm z-10">
               <div className="flex flex-col items-center gap-6">
                 <div className="relative">
                   <RefreshCw className="w-12 h-12 text-brand-purple animate-spin" />
                   <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-brand-magenta animate-pulse" />
                 </div>
                 <span className="text-[10px] uppercase font-bold text-brand-purple tracking-[0.3em]">AI Fabric Simulation...</span>
               </div>
             </div>
           )}

           {quotaExceeded && (
             <div className="absolute inset-0 flex items-center justify-end p-8 pointer-events-none z-20">
               <div className="w-full max-w-[280px] bg-white/95 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.1)] border border-brand-magenta/30 flex flex-col gap-6 pointer-events-auto">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-brand-magenta rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-magenta/20">
                     <Sparkles className="w-5 h-5" />
                   </div>
                   <div>
                     <h4 className="text-sm font-bold text-brand-purple">Atelier Limit</h4>
                     <p className="text-[8px] uppercase font-bold tracking-widest text-brand-magenta">Quota Exceeded</p>
                   </div>
                 </div>
                 
                 <div className="space-y-4">
                   <p className="text-[10px] text-brand-purple/70 leading-relaxed font-medium">
                     To continue rendering high-precision 3D fabric simulations, please upgrade to our Pro Atelier plan.
                   </p>
                   <div className="flex items-center gap-2 p-3 bg-brand-pink/30 rounded-xl border border-brand-magenta/5">
                     <CheckCircle2 className="w-3 h-3 text-brand-magenta" />
                     <span className="text-[8px] font-bold text-brand-purple uppercase tracking-wider">Unlimited 3D Simulations</span>
                   </div>
                 
                   <div className="flex flex-col gap-2">
                     <button className="w-full btn-primary py-4 text-[10px] group shadow-lg">
                       Unlock Pro Access
                       <ArrowRight className="w-3 h-3 group-hover:translate-x-1" />
                     </button>
                     <button 
                       onClick={() => setQuotaExceeded(false)}
                       className="text-[9px] uppercase font-bold text-brand-purple/40 hover:text-brand-purple tracking-widest transition-colors py-2"
                     >
                       Dismiss
                     </button>
                   </div>
                 </div>
               </div>
             </div>
           )}

         {/* STAT CHIPS */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-1 p-1 bg-white shadow-2xl rounded-full border border-brand-purple/5">
           {[
             { label: 'Geometry', value: analysis.bodyType },
             { label: 'Texture', value: analysis.skinTone },
             { label: 'Occasion', value: occasion }
           ].map((stat, i) => (
             <div key={i} className="px-6 py-2 flex flex-col items-center transition-colors">
               <span className="text-[7px] uppercase font-bold text-brand-purple/40 tracking-widest">{stat.label}</span>
               <span className="text-[9px] font-bold text-brand-purple uppercase tracking-wider">{stat.value}</span>
             </div>
           ))}
        </div>
      </div>

      {/* RIGHT: INVENTORY */}
      <div className="w-[440px] flex flex-col gap-6">
        <div className="flex-1 glass-morphism rounded-[2.5rem] flex flex-col overflow-hidden">
           <div className="p-8 border-b border-brand-purple/5 flex justify-between items-center bg-white/40">
              <h4 className="text-xl font-serif text-brand-purple">Atelier Selection</h4>
              <span className="text-[8px] font-bold text-brand-purple/30 uppercase tracking-[0.3em]">AI Curated</span>
           </div>

            <div className="flex-1 p-6 overflow-y-auto no-scrollbar space-y-4">
               {MOCK_CLOTHING.filter(i => i.category === selectedCategory).map((item) => (
                 <div
                   key={item.id}
                   onClick={() => handleTryOn(item)}
                   className={cn(
                     "p-4 rounded-[2rem] border flex gap-6 cursor-pointer transition-all",
                     selectedItems.find(si => si.id === item.id) 
                       ? "bg-brand-purple text-white border-brand-purple" 
                       : "bg-white border-brand-purple/5 hover:border-brand-purple/20"
                   )}
                 >
                   <div className="w-24 h-32 rounded-2xl overflow-hidden relative shadow-sm">
                      <img src={item.image} className="w-full h-full object-cover" />
                      {selectedItems.find(si => si.id === item.id) && (
                        <div className="absolute inset-0 bg-brand-magenta/20 flex items-center justify-center">
                           <CheckCircle2 className="w-8 h-8 text-white" />
                        </div>
                      )}
                   </div>
                   <div className="flex-1 flex flex-col justify-center gap-2">
                      <div className="flex justify-between items-start">
                         <span className="text-xs font-bold uppercase tracking-wider">{item.name}</span>
                         <span className={cn(
                           "text-[8px] font-bold py-1 px-2 rounded-full border uppercase tracking-widest",
                           selectedItems.find(si => si.id === item.id) ? "border-white/40" : "border-brand-purple/10"
                         )}>98% Match</span>
                      </div>
                      <p className={cn(
                        "text-[10px] leading-relaxed",
                        selectedItems.find(si => si.id === item.id) ? "text-white/60" : "text-brand-purple/60"
                      )}>{item.description}</p>
                      <span className="text-sm font-bold tracking-widest">{item.price}</span>
                   </div>
                 </div>
               ))}
            </div>
        </div>

        {/* CHECKOUT CARD */}
        <div className="bg-brand-purple p-10 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10">
              <ShoppingBag className="w-24 h-24" />
           </div>
           <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-baseline">
                 <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Inventory Total</span>
                 <span className="text-3xl font-serif">
                   ${selectedItems.reduce((acc, curr) => acc + parseInt(curr.price.replace('$', '').replace(',', '')), 0).toLocaleString()}
                 </span>
              </div>
              <button className="w-full bg-white text-brand-purple py-5 rounded-full text-[10px] uppercase font-bold tracking-[0.3em] flex items-center justify-center gap-3">
                 Finalize Selection
                 <ArrowRight className="w-4 h-4" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
