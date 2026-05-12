import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Sparkles, X, CheckCircle2, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-purple/40 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-brand-purple/40 hover:text-brand-purple transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-brand-purple rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-brand-purple">Atelier Credits Exhausted</h3>
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-magenta">Upgrade to continue simulating</p>
                </div>
              </div>

              <div className="space-y-6 mb-10">
                <p className="text-sm text-brand-purple/60 leading-relaxed">
                  Your trial of the high-fashion digital simulation has reached its temporary limit. To continue generating 3D try-ons and high-precision geometry mapping, please select a plan.
                </p>

                <div className="grid grid-cols-1 gap-4">
                  <div className="p-6 rounded-3xl border-2 border-brand-magenta bg-brand-pink/20 flex justify-between items-center relative overflow-hidden">
                    <div className="relative z-10">
                      <span className="text-[10px] font-bold text-brand-magenta uppercase tracking-widest block mb-1">PRO ATELIER</span>
                      <h4 className="text-xl font-bold text-brand-purple">Unlimited Simulations</h4>
                      <div className="flex items-center gap-2 mt-2">
                        <CheckCircle2 className="w-3 h-3 text-brand-magenta" />
                        <span className="text-[10px] text-brand-purple/60 italic font-medium">Instant priority rendering</span>
                      </div>
                    </div>
                    <div className="text-right relative z-10">
                      <span className="text-3xl font-serif text-brand-purple">$29</span>
                      <span className="text-[10px] text-brand-purple/40 block">monthly</span>
                    </div>
                    <Sparkles className="absolute -bottom-4 -right-4 w-24 h-24 text-brand-magenta/10" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full btn-primary py-5 group">
                  Unlock Access Now
                  <CreditCard className="w-4 h-4" />
                </button>
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-brand-purple/40" />
                  <span className="text-[9px] uppercase font-bold text-brand-purple/40 tracking-widest">Secure Checkout Powered by Stripe</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
