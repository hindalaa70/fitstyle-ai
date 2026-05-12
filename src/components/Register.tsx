import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../lib/firebase';

const ADMIN_EMAIL = 'admin@fitstyle.ai';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const getRedirectPath = (userEmail: string | null) => {
    if (userEmail === ADMIN_EMAIL) {
      return '/admin';
    }
    return '/app';
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      const redirectPath = getRedirectPath(userCredential.user.email);
      navigate(redirectPath, { replace: true });
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to create account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8 bg-[#fdf2f7] pt-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full glass-morphism p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles className="w-16 h-16 text-brand-purple" />
        </div>

        <div className="text-center mb-10">
           <div className="w-16 h-16 bg-white/50 backdrop-blur-xl rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl border border-white/20">
             <User className="text-brand-purple w-8 h-8" />
           </div>
           <h2 className="text-3xl font-serif text-brand-purple mb-2">Join the Atelier</h2>
           <p className="text-sm text-brand-purple/60">Create your digital profile for a tailored wardrobe experience.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs text-center font-bold uppercase tracking-wider"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Full Name</label>
            <div className="relative">
              <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-purple/40" />
              <input 
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Maria Garcia"
                className="w-full bg-white border border-brand-purple/10 rounded-full py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-brand-magenta/20 transition-all text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-purple/40" />
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="maria@fitstyle.ai"
                className="w-full bg-white border border-brand-purple/10 rounded-full py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-brand-magenta/20 transition-all text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Password</label>
            <div className="relative">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-purple/40" />
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border border-brand-purple/10 rounded-full py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-brand-magenta/20 transition-all text-sm"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full group py-5 disabled:opacity-50"
          >
            {isLoading ? 'Creating Account...' : 'Create Profile'}
            {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-brand-purple/60">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-magenta font-bold hover:underline">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};