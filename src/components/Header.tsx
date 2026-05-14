import React from 'react';
import { ShoppingBag, User as UserIcon, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { api } from '../lib/api';
import { Logo } from './Logo';

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignedIn = Boolean(localStorage.getItem('token'));

  const handleSignOut = () => {
    api.clearToken();
    navigate('/login');
  };

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8 py-6 flex justify-between items-center",
      location.pathname === '/home' && !isSignedIn ? "bg-transparent" : "bg-white/70 backdrop-blur-md border-b border-brand-purple/5"
    )}>
      <Link to="/home" className="group">
        <Logo />
      </Link>

      <nav className="hidden md:flex items-center gap-10">
        {isSignedIn && (
          <>
            <Link to="/home" className="text-[11px] uppercase font-bold tracking-[0.2em] text-brand-purple/60 hover:text-brand-purple transition-colors">Home</Link>
            <Link to="/app" className="text-[11px] uppercase font-bold tracking-[0.2em] text-brand-purple/60 hover:text-brand-purple transition-colors">Studio</Link>
            <Link to="/trending" className="text-[11px] uppercase font-bold tracking-[0.2em] text-brand-purple/60 hover:text-brand-purple transition-colors">Trending</Link>
            <Link to="/wardrobe" className="text-[11px] uppercase font-bold tracking-[0.2em] text-brand-purple/60 hover:text-brand-purple transition-colors">Wardrobe</Link>
          </>
        )}
      </nav>

      <div className="flex items-center gap-6">
        <button className="p-2 text-brand-purple/60 hover:text-brand-purple transition-colors relative">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-brand-magenta rounded-full" />
        </button>
        
        {isSignedIn ? (
          <div className="flex items-center gap-4">
            <button 
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-purple/10 text-[10px] uppercase font-bold tracking-widest text-brand-purple hover:bg-brand-purple hover:text-white transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        ) : (
          <Link 
            to="/login" 
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-purple/10 text-[10px] uppercase font-bold tracking-widest text-brand-purple hover:bg-brand-purple hover:text-white transition-all"
          >
            <UserIcon className="w-4 h-4" />
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
};

