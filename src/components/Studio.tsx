import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Upload, Sparkles, RefreshCw, 
  CheckCircle2, ArrowRight, ChevronRight, X
} from 'lucide-react';
import { 
  analyzePersonImage, 
  generateAvatarImage, 
  BodyAnalysis 
} from '../services/geminiService';
import { cn } from '../lib/utils';
import { StudioView } from './StudioView';
import { PaymentModal } from './PaymentModal';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

type StudioState = 'upload' | 'occasion' | 'analyzing' | 'studio';

const OCCASIONS = [
  { id: 'wedding', label: 'Wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop' },
  { id: 'casual', label: 'Casual', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop' },
  { id: 'formal', label: 'Formal', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
  { id: 'party', label: 'Party', image: 'https://images.unsplash.com/photo-1541339907198-e08756dee81c?q=80&w=2070&auto=format&fit=crop' },
  { id: 'interview', label: 'Interview', image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=2070&auto=format&fit=crop' },
];

export const Studio: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [state, setState] = useState<StudioState>('upload');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<BodyAnalysis | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        navigate('/login', { replace: true });
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setState('occasion');
    };
    reader.readAsDataURL(file);
  };

  const startTransformation = async () => {
    if (!uploadedImage || !selectedOccasion) return;
    
    setState('analyzing');
    setLoadingMessage('Deconstructing Geometry');
    
    try {
      const base64Data = uploadedImage.split(',')[1];
      const result = await analyzePersonImage(base64Data);
      setAnalysis(result);
      
      setLoadingMessage('Synthesizing Identity');
      const avatar = await generateAvatarImage(base64Data, result);
      
      // Ensure we have an avatar before switching state
      if (avatar) {
        setAvatarUrl(avatar);
        // Small delay to ensure state updates smoothly
        setTimeout(() => setState('studio'), 100);
      } else {
        throw new Error('Avatar synthesis failed');
      }
    } catch (error: any) {
      console.error(error);
      const isQuotaError = error.message?.toLowerCase().includes('quota') || 
                          error.message?.toLowerCase().includes('429') ||
                          error.message?.includes('EXHAUSTED');
      
      if (isQuotaError) {
        setShowPayment(true);
      }
      setState('upload');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-8">
      <PaymentModal isOpen={showPayment} onClose={() => setShowPayment(false)} />
      <AnimatePresence mode="wait">
        {state === 'upload' && (
          <motion.div 
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto space-y-12 text-center"
          >
            <div className="space-y-4">
              <h2 className="text-5xl font-serif text-brand-purple">Your Personal Stylist Awaits</h2>
              <p className="text-brand-purple/60 max-w-xl mx-auto">Upload a photo and select your occasion to generate a curated high-fashion look tailored specifically to you.</p>
            </div>

            <div 
              onClick={() => inputRef.current?.click()}
              className="group aspect-video bg-white rounded-[3rem] border-2 border-dashed border-brand-purple/10 flex flex-col items-center justify-center cursor-pointer hover:border-brand-magenta/30 hover:bg-brand-pink/30 transition-all p-12 relative overflow-hidden"
            >
              <input ref={inputRef} type="file" hidden accept="image/*" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
              
              <div className="w-20 h-20 bg-brand-pink rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-brand-purple" />
              </div>
              <h3 className="text-xl font-bold text-brand-purple mb-2">Upload a full-body image</h3>
              <p className="text-sm text-brand-purple/40 uppercase tracking-widest">Drag & drop your photo or browse files</p>
              
              <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-brand-magenta/10 rounded-full">
                 <RefreshCw className="w-3 h-3 text-brand-magenta" />
                 <span className="text-[10px] font-bold text-brand-magenta uppercase tracking-widest">Recommended: Clear lighting, standing pose</span>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'occasion' && (
          <motion.div 
            key="occasion"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-6xl mx-auto space-y-12"
          >
            <div className="flex justify-between items-end">
               <h2 className="text-4xl font-serif text-brand-purple">Select the Occasion</h2>
               <span className="text-[10px] uppercase font-bold tracking-widest text-brand-purple/40">Required Step</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {OCCASIONS.map((occ) => (
                <motion.div
                  key={occ.id}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedOccasion(occ.id)}
                  className={cn(
                    "aspect-[3/4] rounded-2xl overflow-hidden relative cursor-pointer group shadow-lg",
                    selectedOccasion === occ.id ? "ring-4 ring-brand-magenta" : ""
                  )}
                >
                  <img src={occ.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute bottom-6 left-6 right-6 text-center">
                    <span className="text-sm font-bold text-white uppercase tracking-[0.2em]">{occ.label}</span>
                  </div>
                  {selectedOccasion === occ.id && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-brand-magenta rounded-full flex items-center justify-center">
                       <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <button 
                onClick={startTransformation}
                disabled={!selectedOccasion}
                className={cn(
                  "btn-primary px-12 py-5 text-sm uppercase tracking-[0.2em]",
                  !selectedOccasion && "opacity-50 cursor-not-allowed"
                )}
              >
                Continue to Recommendations
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <button onClick={() => setState('upload')} className="mx-auto block text-[10px] uppercase font-bold tracking-widest text-brand-purple/40 hover:text-brand-purple">Back to Upload</button>
          </motion.div>
        )}

        {state === 'analyzing' && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-xl flex flex-col items-center justify-center">
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="w-48 h-48 border-2 border-brand-purple/10 rounded-full p-2"
              >
                <div className="w-full h-full border-2 border-brand-purple/20 border-dashed rounded-full" />
              </motion.div>
              <div className="absolute inset-0 m-auto w-10 h-10 bg-brand-purple rounded-2xl flex items-center justify-center shadow-2xl">
                 <Sparkles className="text-white w-6 h-6" />
              </div>
            </div>
            <div className="mt-12 text-center">
              <span className="text-[12px] uppercase tracking-[0.6em] font-bold text-brand-purple animate-pulse">{loadingMessage}</span>
              <p className="text-[9px] opacity-40 mt-4 italic tracking-widest uppercase">Synchronizing with digital realm...</p>
            </div>
          </motion.div>
        )}

        {state === 'studio' && avatarUrl && analysis && uploadedImage && (
          <motion.div key="studio" initial={{ opacity: 0 }}>
             <StudioView 
                avatarUrl={avatarUrl} 
                analysis={analysis} 
                originalImage={uploadedImage} 
                occasion={selectedOccasion!}
                onQuotaError={() => setShowPayment(true)}
             />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
