import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiUpload, FiCalendar, FiShoppingBag } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-secondary text-primary 
                          px-4 py-2 rounded-full text-sm font-semibold">
            <HiSparkles className="text-primary" />
            PERSONAL STYLIST
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-dark leading-tight">
            Find Your Perfect <br />
            <span className="text-primary">Outfit with AI</span>
          </h1>

          {/* Description */}
          <p className="text-gray-500 text-lg leading-relaxed max-w-md">
            Experience a custom elegance tailored to your unique silhouette 
            and style preferences. Your digital concierge for a sophisticated 
            wardrobe.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => navigate('/signup')}
              className="btn-primary"
            >
              Start Your Transformation
            </button>
            <button
              onClick={() => navigate('/upload')}
              className="btn-secondary"
            >
              View Collections
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-secondary h-96 md:h-[500px] flex items-center justify-center">
            {/* Placeholder for fashion model image */}
            <div className="w-full h-full bg-gradient-to-br from-secondary via-pink-100 to-purple-100 
                            flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">👗</div>
                <p className="text-primary font-semibold">Fashion Model</p>
                <p className="text-gray-400 text-sm">Replace with actual image</p>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-lg p-4 max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <HiSparkles className="text-primary text-lg" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-dark">AI Recommendation</p>
                  <p className="text-xs text-gray-400">Perfect for your body shape</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== THE EFFORTLESS JOURNEY ===== */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary">
              The Effortless Journey
            </h2>
          </div>

          {/* 3 Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Step 1 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center 
                              justify-center mx-auto shadow-lg">
                <FiUpload className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-dark text-lg">1. Upload</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Securely upload your photo. Our AI analyzes your body 
                proportions and style preferences with precision.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center 
                              justify-center mx-auto shadow-lg">
                <FiCalendar className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-dark text-lg">2. Select Occasion</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Tell us where you're going. Whether it's a corporate gala, a weekend 
                escape, or a high-fashion evening.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center 
                              justify-center mx-auto shadow-lg">
                <FiShoppingBag className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-dark text-lg">3. Get Outfit</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Receive AI-curated outfit recommendations complete with accessories 
                and tailored to your virtual silhouette.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SMART WARDROBE SYNC ===== */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left Image */}
          <div className="relative rounded-3xl overflow-hidden">
            <div className="h-80 bg-gradient-to-br from-purple-200 via-pink-200 to-rose-200 
                            rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl mb-3">👚</div>
                <p className="text-primary font-semibold text-sm">Curated Collection</p>
              </div>
            </div>
            {/* Overlay Label */}
            <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 
                            rounded-xl px-4 py-2">
              <p className="text-primary font-bold text-sm">Sustainable Luxury</p>
              <p className="text-gray-400 text-xs">Timeless wardrobe pieces</p>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-3xl p-8 space-y-4">
              <h3 className="text-2xl font-bold text-dark">
                Smart Wardrobe Sync
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Integrate your existing wardrobe with FitStyle AI to suggest new 
                pieces that pair perfectly with what you already own.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-2 bg-secondary 
                                rounded-full px-4 py-2">
                  <span className="text-primary text-lg">⭐</span>
                  <span className="text-primary text-sm font-medium">
                    Style Scoring
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-purple-50 
                                rounded-full px-4 py-2">
                  <span className="text-purple-500 text-lg">👗</span>
                  <span className="text-purple-500 text-sm font-medium">
                    Outfit Matching
                  </span>
                </div>
              </div>

              {/* Learn More */}
              <button className="text-primary font-semibold flex items-center 
                                 gap-2 hover:gap-3 transition-all duration-200">
                Learn more →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="mx-6 mb-16 rounded-3xl overflow-hidden">
        <div className="bg-gradient-to-r from-primary via-accent to-purple-600 
                        py-20 px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Redefine Your Style?
          </h2>
          <p className="text-pink-100 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of professional women who have reinvented their daily look 
            with our intelligent fashion assistance.
          </p>
          <button
            onClick={() => navigate('/signup')}
            className="bg-white text-primary font-bold px-8 py-4 rounded-full 
                       hover:shadow-xl transition-all duration-200 text-lg"
          >
            Try FitStyle For Free
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;