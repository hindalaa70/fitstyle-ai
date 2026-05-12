import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to upload page after sign up
    navigate('/upload');
  };

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center 
                    justify-center px-4 py-12">

      {/* Logo */}
      <div className="mb-6 text-center">
        <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center 
                        justify-center mx-auto shadow-md mb-4">
          <span className="text-primary font-bold text-2xl italic">f</span>
        </div>
        <h1 className="text-2xl font-bold text-primary">FitStyle AI</h1>
        <p className="text-gray-400 text-sm mt-1 text-center">
          Your personal editorial stylist,<br />
          powered by intelligence.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-gray-500 
                               uppercase tracking-wider mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Evelyn Harper"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 
                         text-sm focus:outline-none focus:border-primary 
                         focus:ring-2 focus:ring-secondary transition-all"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-gray-500 
                               uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="evelyn@fitstyle.ai"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 
                         text-sm focus:outline-none focus:border-primary 
                         focus:ring-2 focus:ring-secondary transition-all"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-gray-500 
                               uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 
                           text-sm focus:outline-none focus:border-primary 
                           focus:ring-2 focus:ring-secondary transition-all pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 
                           text-gray-400 hover:text-primary"
              >
                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          {/* Create Account Button - Gradient */}
          <button
            type="submit"
            className="w-full text-white font-bold py-4 rounded-xl 
                       tracking-widest text-sm shadow-lg mt-2
                       transition-all duration-200 hover:opacity-90"
            style={{
              background: 'linear-gradient(135deg, #E91E8C 0%, #9B2D6F 100%)'
            }}
          >
            CREATE ACCOUNT
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-gray-300 text-xs tracking-widest uppercase">
            Identity Verification
          </span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        {/* Sign In Link */}
        <p className="text-center text-gray-400 text-sm">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/signin')}
            className="text-primary font-bold hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>

      {/* Footer Links */}
      <div className="mt-8 flex items-center gap-4 text-gray-300 text-xs 
                      uppercase tracking-widest">
        <button className="hover:text-primary transition-colors">Terms</button>
        <span>·</span>
        <button className="hover:text-primary transition-colors">Privacy</button>
        <span>·</span>
        <button className="hover:text-primary transition-colors">Support</button>
      </div>

      <p className="mt-4 text-gray-300 text-xs tracking-widest uppercase">
        © 2024 FitStyle AI — Curated With Intelligence
      </p>
    </div>
  );
};

export default SignUp;