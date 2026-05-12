import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Landing } from './components/Landing';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Studio } from './components/Studio';
import { AdminDashboard } from './components/Dashboard';

const AppContent: React.FC = () => {
  const location = useLocation();
  const hideHeader = ['/login', '/register', '/admin'].includes(location.pathname);
  const hideFooter = ['/login', '/register', '/admin'].includes(location.pathname);
  
  return (
    <div className="min-h-screen flex flex-col">
      {!hideHeader && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/app" element={<Studio />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
      
      {!hideFooter && (
        <footer className="py-12 px-8 border-t border-brand-purple/5 bg-white">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-2">
              <h3 className="text-xl font-serif text-brand-purple tracking-tight">FitStyle AI</h3>
              <p className="text-[10px] uppercase font-bold text-brand-purple/30 tracking-[0.3em]">
                © 2024 FITSTYLE AI. CURATED ELEGANCE FOR THE MODERN WOMAN.
              </p>
            </div>
            <div className="flex gap-12">
              {['Privacy Policy', 'Terms of Service', 'Sustainability', 'Contact'].map((item) => (
                <a key={item} href="#" className="text-[10px] uppercase font-bold text-brand-purple/40 hover:text-brand-purple tracking-[0.2em] transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}