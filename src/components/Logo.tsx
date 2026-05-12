import React from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className, iconOnly = false }) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative">
        <div className="w-10 h-10 bg-brand-purple rounded-xl flex items-center justify-center shadow-lg shadow-brand-purple/20">
          <Sparkles className="text-white w-6 h-6" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-brand-magenta rounded-full border-2 border-white" />
      </div>
      {!iconOnly && (
        <div className="flex flex-col -space-y-1">
          <span className="text-xl font-serif text-brand-purple tracking-tight">FitStyle</span>
          <span className="text-[8px] uppercase font-bold text-brand-magenta tracking-[0.4em] ml-0.5">AI Atelier</span>
        </div>
      )}
    </div>
  );
};
