import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FiSearch, FiBell, FiUser,
  FiPlus, FiCheck, FiRefreshCw
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import { BsPrinter } from 'react-icons/bs';
import { analyzeBodyShape, virtualTryOn } from '../services/api';

// =====================================================
// PRODUCTS — High Quality URLs
// =====================================================
const ALL_PRODUCTS = [
  // ── DRESSES ──
  {
    id: 1, name: 'Plum Silk Midi', price: 248,
    section: 'DRESSES', zone: 'dress',
    emoji: '👗', colors: ['#6B2D5E', '#2D5016', '#1a1a2e'],
    garment_url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=768&fit=crop&q=90',
    description: 'plum silk midi dress elegant sleeveless',
    body_shapes: ['hourglass', 'pear', 'rectangle'],
    aiPick: true,
  },
  {
    id: 2, name: 'Ivory Wrap Dress', price: 210,
    section: 'DRESSES', zone: 'dress',
    emoji: '👗', colors: ['#F5F0E8', '#C0395B'],
    garment_url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=768&fit=crop&q=90',
    description: 'ivory white wrap dress casual elegant',
    body_shapes: ['hourglass', 'apple', 'pear'],
    aiPick: false,
  },
  {
    id: 3, name: 'Black Midi Dress', price: 195,
    section: 'DRESSES', zone: 'dress',
    emoji: '👗', colors: ['#2D2D2D', '#4A4A4A'],
    garment_url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=768&fit=crop&q=90',
    description: 'black formal midi dress elegant sleeveless',
    body_shapes: ['hourglass', 'rectangle'],
    aiPick: false,
  },

  // ── TOPS ──
  {
    id: 4, name: 'Linen Blazer', price: 198,
    section: 'TOPS', zone: 'top',
    emoji: '🧥', colors: ['#E8E0D0', '#2D2D2D'],
    garment_url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=768&fit=crop&q=90',
    description: 'linen structured blazer office formal beige',
    body_shapes: ['rectangle', 'pear', 'inverted_triangle'],
    aiPick: true,
  },
  {
    id: 5, name: 'White Button Shirt', price: 89,
    section: 'TOPS', zone: 'top',
    emoji: '👕', colors: ['#FFFFFF', '#F0F0F0'],
    garment_url: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=768&fit=crop&q=90',
    description: 'white poplin button shirt feminine elegant',
    body_shapes: ['hourglass', 'apple', 'rectangle'],
    aiPick: false,
  },
  {
    id: 6, name: 'Pink Sweater', price: 110,
    section: 'TOPS', zone: 'top',
    emoji: '🧶', colors: ['#E8A0A0', '#C0395B'],
    garment_url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=768&fit=crop&q=90',
    description: 'pink knit sweater cozy casual warm',
    body_shapes: ['rectangle', 'inverted_triangle'],
    aiPick: false,
  },
  {
    id: 7, name: 'Cream Knit Top', price: 95,
    section: 'TOPS', zone: 'top',
    emoji: '🧶', colors: ['#F5F0E8', '#E0D5C5'],
    garment_url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=768&fit=crop&q=90',
    description: 'cream knit top casual feminine soft',
    body_shapes: ['hourglass', 'pear', 'rectangle'],
    aiPick: false,
  },

  // ── BOTTOMS ──
  {
    id: 8, name: 'Flare Jeans', price: 120,
    section: 'BOTTOMS', zone: 'bottom',
    emoji: '👖', colors: ['#6B8CAE', '#4A6280'],
    garment_url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=768&fit=crop&q=90',
    description: 'high waist blue flare jeans denim casual',
    body_shapes: ['inverted_triangle', 'rectangle', 'pear'],
    aiPick: true,
  },
  {
    id: 9, name: 'Midi Wrap Skirt', price: 95,
    section: 'BOTTOMS', zone: 'bottom',
    emoji: '👘', colors: ['#C0395B', '#9B2D6F'],
    garment_url: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=768&fit=crop&q=90',
    description: 'pink midi wrap skirt feminine elegant',
    body_shapes: ['hourglass', 'apple', 'inverted_triangle'],
    aiPick: false,
  },
  {
    id: 10, name: 'Wide Leg Trousers', price: 135,
    section: 'BOTTOMS', zone: 'bottom',
    emoji: '👔', colors: ['#2D2D2D', '#4A4A4A'],
    garment_url: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=768&fit=crop&q=90',
    description: 'wide leg black trousers formal professional',
    body_shapes: ['inverted_triangle', 'hourglass'],
    aiPick: false,
  },

  // ── SHOES ──
  {
    id: 11, name: 'Nude Heels', price: 122,
    section: 'SHOES', zone: 'shoes',
    emoji: '👠', colors: ['#C8B89A', '#A0876A'],
    garment_url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=768&fit=crop&q=90',
    description: 'nude minimalist pump heels elegant',
    body_shapes: ['hourglass', 'pear', 'rectangle', 'apple', 'inverted_triangle'],
    aiPick: true,
  },
  {
    id: 12, name: 'White Sneakers', price: 85,
    section: 'SHOES', zone: 'shoes',
    emoji: '👟', colors: ['#FFFFFF', '#E0E0E0'],
    garment_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=768&fit=crop&q=90',
    description: 'clean white sneakers casual minimal',
    body_shapes: ['rectangle', 'pear'],
    aiPick: false,
  },
  {
    id: 13, name: 'Black Ankle Boots', price: 165,
    section: 'SHOES', zone: 'shoes',
    emoji: '👢', colors: ['#2D2D2D', '#4A4A4A'],
    garment_url: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=768&fit=crop&q=90',
    description: 'black leather ankle boots chic elegant',
    body_shapes: ['rectangle', 'inverted_triangle'],
    aiPick: false,
  },

  // ── BAGS ──
  {
    id: 14, name: 'Mini White Bag', price: 165,
    section: 'BAGS', zone: 'bag',
    emoji: '👜', colors: ['#FFFFFF', '#F5F5DC'],
    garment_url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=768&fit=crop&q=90',
    description: 'mini white leather structured handbag',
    body_shapes: ['hourglass', 'pear', 'apple', 'rectangle', 'inverted_triangle'],
    aiPick: true,
  },
  {
    id: 15, name: 'Pink Clutch', price: 125,
    section: 'BAGS', zone: 'bag',
    emoji: '👛', colors: ['#E8A0C0', '#C0395B'],
    garment_url: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=768&fit=crop&q=90',
    description: 'pink evening clutch bag elegant party',
    body_shapes: ['hourglass', 'pear', 'apple', 'rectangle', 'inverted_triangle'],
    aiPick: false,
  },
  {
    id: 16, name: 'Brown Tote Bag', price: 145,
    section: 'BAGS', zone: 'bag',
    emoji: '🛍️', colors: ['#8B6914', '#A0876A'],
    garment_url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=768&fit=crop&q=90',
    description: 'brown leather tote handbag casual everyday',
    body_shapes: ['hourglass', 'pear', 'apple', 'rectangle', 'inverted_triangle'],
    aiPick: false,
  },
];

const SECTIONS = ['DRESSES', 'TOPS', 'BOTTOMS', 'SHOES', 'BAGS'];

// =====================================================
// PRODUCT CARD
// =====================================================
const ProductCard = ({ item, isActive, isRecommended, onSelect, disabled }) => (
  <div
    onClick={() => !disabled && onSelect(item)}
    className={`relative bg-white rounded-xl overflow-hidden border-2
                transition-all duration-200 select-none
                ${disabled ? 'opacity-60 cursor-wait' : 'cursor-pointer'}
                ${isActive
                  ? 'border-primary shadow-lg scale-[1.02]'
                  : isRecommended
                    ? 'border-purple-300 hover:border-primary hover:shadow-md'
                    : 'border-gray-100 hover:border-pink-200 hover:shadow-sm'
                }`}
  >
    <div className="relative h-28 overflow-hidden bg-gray-50">
      <img
        src={item.garment_url}
        alt={item.name}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.style.display = 'none';
          if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
        }}
      />
      <div
        style={{
          display: 'none',
          backgroundColor: (item.colors?.[0] || '#eee') + '20',
        }}
        className="absolute inset-0 items-center justify-center text-5xl"
      >
        {item.emoji}
      </div>

      {item.aiPick && (
        <div className="absolute top-1.5 left-1.5 bg-primary text-white
                        text-xs px-1.5 py-0.5 rounded-full font-bold
                        flex items-center gap-0.5 z-10">
          <HiSparkles size={8} /> AI
        </div>
      )}
      {isRecommended && !item.aiPick && (
        <div className="absolute top-1.5 left-1.5 bg-purple-500 text-white
                        text-xs px-1.5 py-0.5 rounded-full font-bold z-10">
          For You
        </div>
      )}
      {isActive ? (
        <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-primary
                        rounded-full flex items-center justify-center z-10 shadow">
          <FiCheck className="text-white" size={11} />
        </div>
      ) : (
        <button className="absolute bottom-1.5 right-1.5 w-6 h-6 bg-white
                           rounded-full shadow flex items-center justify-center
                           hover:bg-primary hover:text-white transition-all z-10">
          <FiPlus size={11} />
        </button>
      )}
    </div>

    <div className="p-2">
      <p className="text-xs font-semibold text-dark truncate">{item.name}</p>
      <div className="flex items-center justify-between mt-0.5">
        <p className="text-primary font-bold text-sm">${item.price}</p>
        <div className="flex gap-0.5">
          {item.colors?.slice(0, 3).map((c, i) => (
            <div key={i} className="w-3 h-3 rounded-full border border-gray-200"
                 style={{ backgroundColor: c }} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

// =====================================================
// MAIN PAGE
// =====================================================
const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { image, occasion } = location.state || {};

  const [analysis,        setAnalysis]        = useState(null);
  const [isAnalyzing,     setIsAnalyzing]     = useState(false);
  const [selections,      setSelections]      = useState({});
  const [displayImage,    setDisplayImage]    = useState(image);
  const [originalImage]                       = useState(image);
  const [tryOnLoading,    setTryOnLoading]    = useState(false);
  const [tryOnItemName,   setTryOnItemName]   = useState('');
  const [tryOnProgress,   setTryOnProgress]   = useState(0);
  const [tryOnError,      setTryOnError]      = useState('');
  const [spaceUsed,       setSpaceUsed]       = useState('');
  const [activeStyle,     setActiveStyle]     = useState('Effortless');
  const [lastClickedItem, setLastClickedItem] = useState(null);

  // ── Analyze body shape ──────────────────────────
  useEffect(() => {
    if (!image) return;
    const run = async () => {
      try {
        setIsAnalyzing(true);
        const b64  = image.split(',')[1];
        const arr  = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
        const blob = new Blob([arr], { type: 'image/jpeg' });
        const file = new File([blob], 'photo.jpg', { type: 'image/jpeg' });
        const res  = await analyzeBodyShape(file);
        setAnalysis(res.analysis);
      } catch {
        setAnalysis({
          body_shape: 'rectangle', estimated_size: 'M', confidence: 0.92,
          rules: {
            icon: '▭',
            tip: 'Create curves with layering and belts.',
            styles: ['peplum tops', 'belted dresses', 'wrap styles'],
          },
        });
      } finally {
        setIsAnalyzing(false);
      }
    };
    run();
  }, [image]);

  // ── Progress bar ────────────────────────────────
  useEffect(() => {
    if (!tryOnLoading) { setTryOnProgress(0); return; }
    setTryOnProgress(5);
    const iv = setInterval(() => {
      setTryOnProgress(p => (p < 88 ? p + Math.random() * 6 : p));
    }, 1500);
    return () => clearInterval(iv);
  }, [tryOnLoading]);

  // ── Handle item click ───────────────────────────
  const handleSelectItem = async (item) => {
    setTryOnError('');
    setSpaceUsed('');

    // Deselect
    if (selections[item.zone]?.id === item.id) {
      const next = { ...selections };
      delete next[item.zone];
      setSelections(next);
      if (Object.keys(next).length === 0) setDisplayImage(originalImage);
      return;
    }

    // Update selections
    const next = { ...selections, [item.zone]: item };
    if (item.zone === 'dress') { delete next['top']; delete next['bottom']; }
    if (item.zone === 'top' || item.zone === 'bottom') delete next['dress'];
    setSelections(next);
    setLastClickedItem(item);

    if (!originalImage) return;

    try {
      setTryOnLoading(true);
      setTryOnItemName(item.name);

      // ✅ Always use ORIGINAL photo
      const result = await virtualTryOn(
        originalImage,
        item.garment_url,
        item.description
      );

      if (result?.result_image) {
        setDisplayImage(result.result_image);
        setSpaceUsed(result.space_used || 'AI');
        setTryOnProgress(100);
      } else {
        setTryOnError(
          'AI try-on is busy. Please wait 1–2 minutes and try again.'
        );
      }
    } catch (err) {
      console.error('Try-on error:', err);
      const msg =
        err?.response?.data?.detail ||
        err?.message ||
        'Try-on failed.';
      setTryOnError(msg.slice(0, 150));
    } finally {
      setTryOnLoading(false);
      setTryOnItemName('');
    }
  };

  // ── Retry ───────────────────────────────────────
  const handleRetry = () => {
    if (!lastClickedItem) return;
    setTryOnError('');
    const next = { ...selections };
    delete next[lastClickedItem.zone];
    setSelections(next);
    handleSelectItem(lastClickedItem);
  };

  const isForUser = (item) =>
    analysis?.body_shape && item.body_shapes?.includes(analysis.body_shape);

  const selectedList = Object.values(selections);
  const total        = selectedList.reduce((s, i) => s + i.price, 0);
  const harmony      = analysis?.confidence
    ? Math.round(analysis.confidence * 100) : 98;

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* ════════ NAVBAR ════════ */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="px-6 py-3 flex items-center justify-between gap-4">
          <div onClick={() => navigate('/')}
               className="flex items-center gap-1 cursor-pointer shrink-0">
            <HiSparkles className="text-primary" />
            <span className="font-bold text-primary text-sm italic">FitStyle AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => navigate('/')}
                    className="text-gray-400 text-sm hover:text-primary">
              Home
            </button>
            <button className="text-primary text-sm font-semibold
                               border-b-2 border-primary pb-0.5">
              Wardrobe
            </button>
          </div>
          <div className="flex-1 max-w-xs relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2
                                 text-gray-300" size={13} />
            <input placeholder="Search pieces..."
                   className="w-full bg-gray-50 border border-gray-100
                              rounded-full pl-8 pr-4 py-1.5 text-xs
                              focus:outline-none focus:border-primary" />
          </div>
          <div className="flex items-center gap-3">
            <FiBell className="text-gray-400 cursor-pointer hover:text-primary" size={18} />
            <FiUser className="text-gray-400 cursor-pointer hover:text-primary" size={18} />
          </div>
        </div>
      </nav>

      {/* ════════ AI ANALYSIS BANNER ════════ */}
      <div className="mx-4 mt-2 rounded-2xl p-3 flex items-center
                      justify-between gap-3"
           style={{ background: 'linear-gradient(135deg,#F8E8ED,#F0E0F0)' }}>
        {isAnalyzing ? (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center
                            justify-center animate-spin shrink-0">
              <HiSparkles className="text-white text-sm" />
            </div>
            <p className="text-xs font-bold text-primary">
              🔍 Grok AI Analyzing Your Body Shape...
            </p>
          </div>
        ) : analysis ? (
          <>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center
                              justify-center text-xl shrink-0">
                {analysis.rules?.icon || '✨'}
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-wide">
                  {analysis.body_shape?.replace('_', ' ')} Shape ·
                  Size {analysis.estimated_size} · {occasion}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{analysis.rules?.tip}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {analysis.rules?.styles?.slice(0, 3).map((s, i) => (
                    <span key={i} className="bg-white text-primary text-xs px-2
                                             py-0.5 rounded-full border
                                             border-pink-200 font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-xs text-gray-400">Harmony</p>
              <p className="text-2xl font-bold text-primary">{harmony}%</p>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3 w-full">
            <HiSparkles className="text-primary text-xl shrink-0" />
            <p className="text-xs text-primary font-bold flex-1">
              Upload a full-body photo to get AI style recommendations!
            </p>
            <button onClick={() => navigate('/upload')}
                    className="shrink-0 bg-primary text-white text-xs px-3
                               py-1.5 rounded-full font-semibold hover:opacity-90">
              Upload →
            </button>
          </div>
        )}
      </div>

      {/* ════════ 3-COLUMN LAYOUT ════════ */}
      <div className="flex flex-1 overflow-hidden"
           style={{ height: 'calc(100vh - 125px)' }}>

        {/* ══ LEFT: PRODUCTS ══ */}
        <div className="w-56 shrink-0 border-r border-gray-100
                        overflow-y-auto bg-white p-3">
          <div className="mb-3">
            <h2 className="font-bold text-dark text-sm">Collections</h2>
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Curated for your style DNA
            </p>
            {analysis && (
              <div className="mt-1.5 bg-secondary rounded-lg px-2 py-1.5">
                <p className="text-primary text-xs font-semibold">
                  💜 "For You" = fits your{' '}
                  {analysis.body_shape?.replace('_', ' ')} shape
                </p>
              </div>
            )}
          </div>

          {SECTIONS.map(section => {
            const items = ALL_PRODUCTS.filter(p => p.section === section);
            return (
              <div key={section} className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-gray-400
                                 uppercase tracking-wider">{section}</h3>
                  <span className="text-gray-300 text-xs">{items.length}</span>
                </div>
                <div className="space-y-2">
                  {items.map(item => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      isActive={selections[item.zone]?.id === item.id}
                      isRecommended={isForUser(item)}
                      onSelect={handleSelectItem}
                      disabled={tryOnLoading}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          <button
            className="w-full text-white text-xs font-bold py-3 rounded-full
                       flex items-center justify-center gap-2 shadow-lg
                       hover:opacity-90 transition-all sticky bottom-2 mt-2"
            style={{ background: 'linear-gradient(135deg,#E91E8C,#9B2D6F)' }}>
            <HiSparkles /> Generate a Look
          </button>
        </div>

        {/* ══ CENTER: VIRTUAL TRY-ON ══ */}
        <div className="flex-1 flex flex-col items-center justify-center
                        bg-gray-50 p-4">

          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white"
               style={{ width: '300px', height: '460px' }}>

            {displayImage ? (
              <img
                src={displayImage}
                alt="Virtual try-on"
                className="w-full h-full object-cover object-top
                           transition-opacity duration-500"
                style={{ opacity: tryOnLoading ? 0.4 : 1 }}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-gray-100
                              to-gray-200 flex flex-col items-center justify-center">
                <div className="text-6xl mb-3">🧍‍♀️</div>
                <p className="text-gray-400 text-sm font-medium">Upload your photo</p>
                <p className="text-gray-300 text-xs mt-1">to see virtual try-on</p>
                <button onClick={() => navigate('/upload')}
                        className="mt-4 bg-primary text-white text-xs px-5 py-2
                                   rounded-full font-semibold hover:opacity-90">
                  Upload Photo →
                </button>
              </div>
            )}

            {/* Loading Overlay */}
            {tryOnLoading && (
              <div className="absolute inset-0 bg-black bg-opacity-65
                              flex flex-col items-center justify-center
                              rounded-3xl backdrop-blur-sm z-30">
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 rounded-full border-4
                                  border-white border-opacity-20" />
                  <div className="absolute inset-0 rounded-full border-4
                                  border-t-white border-r-white
                                  border-b-transparent border-l-transparent
                                  animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <HiSparkles className="text-white text-xl" />
                  </div>
                </div>
                <p className="text-white font-bold text-sm mb-1">
                  AI Dressing You...
                </p>
                <p className="text-white text-xs text-center px-6 opacity-80 mb-4">
                  Putting {tryOnItemName} on you
                </p>
                <div className="w-44 bg-white bg-opacity-20 rounded-full h-2">
                  <div className="h-2 rounded-full bg-white transition-all duration-1000"
                       style={{ width: `${tryOnProgress}%` }} />
                </div>
                <p className="text-white text-xs mt-2 opacity-60">~30–60 seconds</p>
              </div>
            )}

            {/* Occasion Badge */}
            <div className="absolute top-3 right-3 bg-white bg-opacity-95
                            rounded-full px-3 py-1.5 flex items-center gap-1.5
                            shadow-md" style={{ zIndex: 20 }}>
              <HiSparkles className="text-primary" size={11} />
              <span className="text-xs font-semibold text-dark capitalize">
                {occasion || 'Casual'}
              </span>
            </div>

            {/* Harmony Badge */}
            {analysis && (
              <div className="absolute top-3 left-3 bg-primary text-white
                              rounded-full px-2.5 py-1 shadow-md"
                   style={{ zIndex: 20 }}>
                <span className="text-xs font-bold">{harmony}%</span>
              </div>
            )}

            {/* Wearing Badge */}
            {selectedList.length > 0 && !tryOnLoading && (
              <div className="absolute bottom-3 left-2 right-2 bg-white
                              bg-opacity-95 rounded-2xl px-3 py-2 shadow-lg"
                   style={{ zIndex: 20 }}>
                <div className="flex items-center gap-2">
                  <HiSparkles className="text-primary shrink-0 text-sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-primary">
                      ✅ AI Try-On: {selectedList.length} item
                      {selectedList.length > 1 ? 's' : ''}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {selectedList.map(i => i.name).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Error Message */}
          {tryOnError && (
            <div className="mt-3 bg-red-50 border border-red-200
                            rounded-xl px-4 py-3 text-xs text-center max-w-xs">
              <p className="text-red-500 font-bold mb-1">⚠️ Try-On Unavailable</p>
              <p className="text-red-400">{tryOnError}</p>
              <button
                onClick={handleRetry}
                className="mt-2 bg-primary text-white px-4 py-1.5 rounded-full
                           text-xs font-semibold hover:opacity-90 transition-all">
                🔄 Try Again
              </button>
            </div>
          )}

          {/* Reset Button */}
          {displayImage !== originalImage && !tryOnLoading && (
            <button
              onClick={() => {
                setDisplayImage(originalImage);
                setSelections({});
                setTryOnError('');
                setSpaceUsed('');
                setLastClickedItem(null);
              }}
              className="mt-3 flex items-center gap-1.5 text-xs text-gray-400
                         hover:text-primary transition-colors">
              <FiRefreshCw size={12} /> Reset to original photo
            </button>
          )}

          {/* Style Tags */}
          <div className="flex items-center gap-6 mt-4">
            {['Effortless', 'Elegant', 'Serene'].map(tag => (
              <button key={tag} onClick={() => setActiveStyle(tag)}
                      className={`text-sm font-medium transition-all
                                  ${activeStyle === tag
                                    ? 'text-primary font-bold border-b-2 border-primary pb-0.5'
                                    : 'text-gray-400 hover:text-primary'}`}>
                {tag}
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-2 text-center">
            {tryOnLoading
              ? '⏳ AI is generating your try-on...'
              : '💡 Click any item — AI will dress you in it!'}
          </p>
        </div>

        {/* ══ RIGHT: SELECTION ══ */}
        <div className="w-60 shrink-0 border-l border-gray-100
                        overflow-y-auto bg-white p-4 flex flex-col">
          <div className="mb-3">
            <h2 className="font-bold text-dark text-sm">Your Selection</h2>
            <div className="mt-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-400">AI Style Harmony</span>
                <span className="text-primary font-bold">{harmony}%</span>
              </div>
              <div className="bg-gray-100 rounded-full h-2">
                <div className="h-2 rounded-full transition-all duration-500"
                     style={{
                       width: `${harmony}%`,
                       background: 'linear-gradient(90deg,#E91E8C,#9B2D6F)',
                     }} />
              </div>
            </div>
          </div>

          <div className="space-y-2 flex-1">
            {selectedList.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <div className="text-5xl">👗</div>
                <p className="text-xs text-gray-400 leading-relaxed text-center">
                  Click items on the left.<br />AI will make you wear them!
                </p>
              </div>
            ) : (
              selectedList.map(item => (
                <div key={item.id}
                     onClick={() => !tryOnLoading && handleSelectItem(item)}
                     className="flex items-center gap-2 p-2 rounded-xl
                                hover:bg-red-50 cursor-pointer transition-colors group">
                  <div className="w-10 h-12 rounded-lg overflow-hidden
                                  shrink-0 border border-gray-100">
                    <img src={item.garment_url} alt={item.name}
                         className="w-full h-full object-cover"
                         onError={e => { e.target.style.display = 'none'; }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-dark truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400 capitalize">{item.zone}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold">${item.price}</p>
                    <p className="text-red-300 text-xs opacity-0
                                  group-hover:opacity-100 transition-opacity">
                      remove
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Totals */}
          <div className="border-t border-gray-100 mt-3 pt-3 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Items ({selectedList.length})</span>
              <span className="font-semibold">${total}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">AI Styling Fee</span>
              <span className="text-green-500 font-bold">FREE</span>
            </div>
            <div className="flex justify-between items-center pt-2
                            border-t border-gray-100">
              <span className="font-bold text-dark">Total</span>
              <span className="font-bold text-primary text-xl">${total}</span>
            </div>
          </div>

          <div className="space-y-2 mt-3">
            <button
              onClick={() => navigate('/order-review', {
                state: { selections, total, occasion }
              })}
              disabled={selectedList.length === 0}
              className="w-full text-white font-bold py-3 rounded-xl text-sm
                         shadow-md hover:opacity-90 transition-all
                         disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg,#E91E8C,#9B2D6F)' }}>
              Finish
            </button>
            <button
              onClick={() => navigate('/pdf-preview', {
                state: { selections, total, occasion }
              })}
              className="w-full flex items-center justify-center gap-2 border
                         border-gray-200 text-gray-500 text-xs font-medium
                         py-2.5 rounded-xl hover:border-primary
                         hover:text-primary transition-all">
              <BsPrinter size={13} /> Print PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;