import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { FaGoogle, FaApple } from 'react-icons/fa';

const SignIn = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to upload page after sign in
    navigate('/upload');
  };

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center 
                    justify-center px-4 py-12">

      {/* Logo */}
      <div className="mb-6 text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center 
                        justify-center mx-auto shadow-md mb-4 overflow-hidden">
          <span className="text-4xl">👗</span>
        </div>
        <h1 className="text-2xl font-bold text-primary">FitStyle AI</h1>
      </div>

      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-dark">Welcome Back, Stylist</h2>
        <p className="text-gray-400 text-sm mt-1">
          Elevate your wardrobe with effortless intelligence.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <form onSubmit={handleSubmit} className="space-y-5">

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
              placeholder="name@luxury.com"
              className="w-full border border-pink-100 bg-pink-50 rounded-xl 
                         px-4 py-3 text-sm focus:outline-none focus:border-primary 
                         focus:ring-2 focus:ring-secondary transition-all"
              required
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-gray-500 
                                 uppercase tracking-wider">
                Password
              </label>
              <button
                type="button"
                className="text-primary text-xs font-semibold 
                           hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full border border-pink-100 bg-pink-50 rounded-xl 
                           px-4 py-3 text-sm focus:outline-none focus:border-primary 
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-accent text-white font-bold py-4 rounded-xl 
                       hover:bg-primary transition-all duration-200 
                       tracking-widest text-sm shadow-lg mt-2"
          >
            SIGN IN TO STUDIO →
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-gray-400 text-xs tracking-widest">
            OR CONTINUE WITH
          </span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 border 
                             border-gray-200 rounded-xl py-3 text-sm font-medium 
                             text-gray-600 hover:bg-gray-50 transition-all">
            <FaGoogle className="text-red-500" size={16} />
            GOOGLE
          </button>
          <button className="flex items-center justify-center gap-2 border 
                             border-gray-200 rounded-xl py-3 text-sm font-medium 
                             text-gray-600 hover:bg-gray-50 transition-all">
            <FaApple size={16} />
            APPLE
          </button>
        </div>
      </div>

      {/* Sign Up Link */}
      <p className="mt-8 text-gray-400 text-sm">
        New to the collection?{' '}
        <button
          onClick={() => navigate('/signup')}
          className="text-primary font-bold hover:underline"
        >
          Request Access
        </button>
      </p>

      {/* Footer */}
      <p className="mt-8 text-gray-300 text-xs tracking-widest uppercase">
        © 2024 FitStyle AI — Curated Excellence
      </p>
    </div>
  );
};

export default SignIn;