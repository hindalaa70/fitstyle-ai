import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

const ADMIN_EMAIL = 'admin@fitstyle.ai';

export const Login: React.FC = () => {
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const redirectPath = getRedirectPath(userCredential.user.email);
      navigate(redirectPath, { replace: true });
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      const redirectPath = getRedirectPath(userCredential.user.email);
      navigate(redirectPath, { replace: true });
    } catch (err: any) {
      console.error('Google login error:', err);
      setError(err.message || 'Could not sign in with Google. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-8 bg-[#fdf2f7] py-12">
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
             <Sparkles className="text-brand-purple w-8 h-8" />
           </div>
           <h2 className="text-3xl font-serif text-brand-purple mb-2">Welcome Back</h2>
           <p className="text-sm text-brand-purple/60">Enter your credentials to access the Atelier.</p>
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

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center px-4">
              <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">Email Address</label>
              <span className="text-[8px] text-brand-purple/20 uppercase font-mono tracking-tighter">admin@fitstyle.ai</span>
            </div>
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
            <div className="flex justify-between items-center px-4">
              <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">Password</label>
              <span className="text-[8px] text-brand-purple/20 uppercase font-mono tracking-tighter">admin123</span>
            </div>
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
            <div className="flex justify-end pr-4">
              <button type="button" className="text-[10px] uppercase font-bold tracking-[0.1em] text-brand-magenta hover:underline">Forgot password?</button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full group py-5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing in...' : 'Sign In to Atelier'}
            {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-brand-purple/5 space-y-4">
          <p className="text-center text-[10px] uppercase font-bold tracking-[0.1em] text-brand-purple/30">Or continue with</p>
          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full bg-white border border-brand-purple/10 py-4 rounded-full flex items-center justify-center gap-3 hover:bg-brand-pink transition-colors disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="font-bold text-brand-purple text-sm">Sign in with Google</span>
          </button>
        </div>

        <p className="text-center mt-8 text-sm text-brand-purple/60">
          New to FitStyle?{' '}
          <Link to="/register" className="text-brand-magenta font-bold hover:underline">Create Account</Link>
        </p>
      </motion.div>
    </div>
  );
};
