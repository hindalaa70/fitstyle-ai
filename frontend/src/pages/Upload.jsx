import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUploadCloud, FiBell, FiUser } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

const occasions = [
  {
    id: 'wedding',
    label: 'Wedding',
    emoji: '💒',
    color: 'from-green-800 to-green-600',
    bg: '#2D5016'
  },
  {
    id: 'casual',
    label: 'Casual',
    emoji: '👚',
    color: 'from-amber-700 to-amber-500',
    bg: '#8B6914'
  },
  {
    id: 'formal',
    label: 'Formal',
    emoji: '💼',
    color: 'from-gray-800 to-gray-600',
    bg: '#2D3748'
  },
  {
    id: 'party',
    label: 'Party',
    emoji: '🎉',
    color: 'from-purple-900 to-purple-700',
    bg: '#4A1D6B'
  },
  {
    id: 'interview',
    label: 'Interview',
    emoji: '🏢',
    color: 'from-gray-600 to-gray-400',
    bg: '#4A5568'
  }
];

const Upload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  // Handle file selection
  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setError('');
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    } else {
      setError('Please upload a valid image file.');
    }
  };

  // Handle drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  // Handle Continue Button
  const handleContinue = () => {
    if (!selectedImage) {
      setError('Please upload a photo first.');
      return;
    }
    if (!selectedOccasion) {
      setError('Please select an occasion.');
      return;
    }
    // Navigate to results
    navigate('/results', {
      state: {
        image: imagePreview,
        occasion: selectedOccasion
      }
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* ===== NAVBAR ===== */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <HiSparkles className="text-primary text-xl" />
            <span className="font-bold text-primary text-lg italic">
              FitStyle AI
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate('/')}
              className="text-gray-500 hover:text-primary transition-colors text-sm"
            >
              Home
            </button>
            <button
              className="text-gray-500 hover:text-primary transition-colors text-sm"
            >
              Wardrobe
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <FiBell className="text-gray-400 hover:text-primary 
                               cursor-pointer" size={20} />
            <FiUser className="text-gray-400 hover:text-primary 
                               cursor-pointer" size={20} />
          </div>
        </div>
      </nav>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">

        {/* Page Heading */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-accent mb-3">
            Your Personal Stylist Awaits
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-md mx-auto">
            Upload a photo and select your occasion to generate a curated 
            high-fashion look tailored specifically to you.
          </p>
        </div>

        {/* ===== UPLOAD AREA ===== */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
          className={`border-2 border-dashed rounded-2xl p-12 text-center 
                      cursor-pointer transition-all duration-200 mb-10
                      ${isDragging
                        ? 'border-primary bg-secondary scale-[1.01]'
                        : 'border-pink-200 bg-pink-50 hover:border-primary hover:bg-secondary'
                      }
                      ${selectedImage ? 'border-primary bg-secondary' : ''}`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => handleFileSelect(e.target.files[0])}
            accept="image/*"
            className="hidden"
          />

          {/* Show preview or upload icon */}
          {imagePreview ? (
            <div className="flex flex-col items-center gap-4">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-40 h-52 object-cover rounded-2xl shadow-lg"
              />
              <p className="text-primary font-semibold text-sm">
                ✅ Photo uploaded! Click to change.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              {/* Upload Icon */}
              <div className="w-14 h-14 bg-white rounded-full flex items-center 
                              justify-center shadow-md mx-auto">
                <FiUploadCloud className="text-primary text-2xl" />
              </div>

              <h3 className="font-semibold text-dark text-lg">
                Upload a full-body image
              </h3>
              <p className="text-gray-400 text-sm">
                Drag & drop your photo or{' '}
                <span className="text-primary font-semibold underline">
                  browse files
                </span>
              </p>

              {/* Recommendation Tag */}
              <div className="inline-flex items-center gap-2 bg-white 
                              border border-pink-200 rounded-full px-4 py-2 
                              text-xs text-gray-400 mt-2">
                <span className="text-primary">💡</span>
                Recommended: Clear lighting, standing pose
                <span className="text-primary">✨</span>
              </div>
            </div>
          )}
        </div>

        {/* ===== OCCASION SELECTOR ===== */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-dark">
              Select the Occasion
            </h2>
            <span className="text-xs font-semibold text-gray-400 
                             uppercase tracking-widest">
              Required Step
            </span>
          </div>

          {/* Occasion Cards */}
          <div className="grid grid-cols-5 gap-3">
            {occasions.map((occasion) => (
              <div
                key={occasion.id}
                onClick={() => setSelectedOccasion(occasion.id)}
                className={`relative rounded-xl overflow-hidden cursor-pointer 
                            h-28 transition-all duration-200 hover:scale-105
                            ${selectedOccasion === occasion.id
                              ? 'ring-3 ring-primary scale-105 shadow-lg'
                              : 'hover:shadow-md'
                            }`}
                style={{ ringWidth: '3px' }}
              >
                {/* Background */}
                <div
                  className={`w-full h-full bg-gradient-to-b 
                              ${occasion.color} flex items-center 
                              justify-center`}
                >
                  <span className="text-3xl">{occasion.emoji}</span>
                </div>

                {/* Selected checkmark */}
                {selectedOccasion === occasion.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary 
                                  rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 bg-black 
                                bg-opacity-40 py-1.5 text-center">
                  <span className="text-white text-xs font-semibold">
                    {occasion.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== ERROR MESSAGE ===== */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-500 
                          rounded-xl px-4 py-3 text-sm text-center mb-6">
            ⚠️ {error}
          </div>
        )}

        {/* ===== CONTINUE BUTTON ===== */}
        <div className="text-center">
          <button
            onClick={handleContinue}
            className="text-white font-bold px-12 py-4 rounded-full 
                       text-sm tracking-wide shadow-lg hover:opacity-90 
                       transition-all duration-200 hover:shadow-xl 
                       hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #E91E8C 0%, #9B2D6F 100%)'
            }}
          >
            Continue to Recommendations →
          </button>
          <p className="text-gray-300 text-xs tracking-widest uppercase mt-4">
            Powered by FitStyle AI Curated Intelligence
          </p>
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-gray-100 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row 
                        justify-between items-start gap-4">
          {/* Left */}
          <div>
            <p className="font-bold text-primary text-sm">FitStyle AI</p>
            <p className="text-gray-300 text-xs mt-1 uppercase tracking-wider">
              © 2024 FitStyle AI — Curated Elegance for the Modern Woman.
            </p>
          </div>

          {/* Right Links */}
          <div className="flex items-center gap-6 text-xs text-gray-400 
                          uppercase tracking-widest">
            <button className="hover:text-primary transition-colors">
              Privacy Policy
            </button>
            <button className="hover:text-primary transition-colors">
              Terms of Service
            </button>
            <button className="hover:text-primary transition-colors">
              Sustainability
            </button>
            <button className="hover:text-primary transition-colors">
              Contact
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Upload;