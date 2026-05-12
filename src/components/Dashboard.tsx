import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, Plus, Search, Tag, DollarSign, Layers, 
  Trash2, Edit3, Image as ImageIcon, Sparkles, Loader2,
  Package, TrendingUp, Users, LogOut, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { analyzeProductImage } from '../services/geminiService';

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  fabric: string;
}

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/login', { replace: true });
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Emerald Empire Silk Gown', category: 'dress', price: '$1,200', image: 'https://images.unsplash.com/photo-1595777457583-95e059d5314d?q=80&w=1936&auto=format&fit=crop', description: 'Emerald green silk floor-length gown...', fabric: 'Silk' },
    { id: '2', name: 'Scarlet Royal Dress', category: 'dress', price: '$1,450', image: 'https://images.unsplash.com/photo-1518767271812-4330b356190d?q=80&w=2072&auto=format&fit=crop', description: 'Vibrant scarlet red silk gown...', fabric: 'Silk' },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'dress',
    price: '',
    description: '',
    image: '',
    fabric: ''
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1];
      setAnalyzing(true);
      try {
        const analysis = await analyzeProductImage(base64);
        setNewProduct({
          ...newProduct,
          name: analysis.name,
          category: analysis.category,
          price: analysis.price,
          description: analysis.description,
          fabric: analysis.fabric,
          image: reader.result as string
        });
      } catch (err) {
        console.error(err);
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!newProduct.name || !newProduct.price) return;
    const item: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: newProduct.name!,
      category: newProduct.category!,
      price: newProduct.price!,
      description: newProduct.description!,
      image: newProduct.image || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
      fabric: newProduct.fabric!
    };
    setProducts([item, ...products]);
    setIsAdding(false);
    setNewProduct({ name: '', category: 'dress', price: '', description: '', image: '', fabric: '' });
  };

  return (
    <div className="min-h-screen pt-24 px-8 pb-12 bg-[#fdf2f7]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* HEADER STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Revenue', value: '$124,500', icon: TrendingUp, delta: '+12.5%' },
            { label: 'Inventory', value: '1,420', icon: Package, delta: 'Healthy' },
            { label: 'Active Users', value: '2,840', icon: Users, delta: '+5%' },
            { label: 'Try-ons Today', value: '840', icon: Sparkles, delta: 'Trending' },
          ].map((stat, i) => (
            <div key={i} className="glass-morphism p-6 rounded-[2rem] space-y-4">
              <div className="flex justify-between items-center">
                <div className="w-10 h-10 bg-brand-purple/10 rounded-xl flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-brand-purple" />
                </div>
                <span className="text-[10px] font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">{stat.delta}</span>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">{stat.label}</p>
                <p className="text-2xl font-serif text-brand-purple font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CONTROLS */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-serif text-brand-purple italic">Atelier Inventory</h2>
            <button onClick={handleSignOut} className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-brand-magenta hover:underline ml-4">
              <LogOut className="w-3 h-3" />
              Sign Out
            </button>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-purple/40" />
               <input 
                 type="text" 
                 placeholder="Search products..." 
                 className="w-full bg-white border border-brand-purple/10 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-brand-magenta/20"
               />
            </div>
            <button 
              onClick={() => setIsAdding(true)}
              className="btn-primary py-3 px-6 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </button>
          </div>
        </div>

        {/* PRODUCT LIST */}
        <div className="glass-morphism rounded-[2.5rem] overflow-hidden border border-white/40">
           <table className="w-full text-left border-collapse">
             <thead>
               <tr className="bg-brand-purple/5 border-b border-brand-purple/5">
                 <th className="px-8 py-5 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">Product</th>
                 <th className="px-8 py-5 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">Category</th>
                 <th className="px-8 py-5 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">Price</th>
                 <th className="px-8 py-5 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">Fabric</th>
                 <th className="px-8 py-5 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40">Actions</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-brand-purple/5">
               {products.map((p) => (
                 <tr key={p.id} className="hover:bg-white/40 transition-colors">
                   <td className="px-8 py-6">
                     <div className="flex items-center gap-4">
                       <img src={p.image} className="w-12 h-16 object-cover rounded-lg shadow-sm" />
                       <span className="font-bold text-brand-purple text-sm">{p.name}</span>
                     </div>
                   </td>
                   <td className="px-8 py-6">
                     <span className="text-[10px] px-3 py-1 bg-brand-pink border border-brand-purple/10 rounded-full text-brand-purple uppercase font-bold tracking-widest">{p.category}</span>
                   </td>
                   <td className="px-8 py-6 font-serif font-bold text-brand-purple tracking-widest">{p.price}</td>
                   <td className="px-8 py-6 text-sm text-brand-purple/60 italic">{p.fabric}</td>
                   <td className="px-8 py-6">
                     <div className="flex gap-2">
                        <button className="p-2 hover:bg-brand-purple/10 rounded-xl text-brand-purple/40 hover:text-brand-purple transition-all"><Edit3 className="w-4 h-4" /></button>
                        <button className="p-2 hover:bg-red-100 rounded-xl text-red-300 hover:text-red-600 transition-all"><Trash2 className="w-4 h-4" /></button>
                     </div>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      </div>

      {/* ADD MODAL */}
      {isAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-brand-purple/20 backdrop-blur-md">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-white max-w-4xl w-full rounded-[3rem] p-12 shadow-2xl flex flex-col md:flex-row gap-12"
           >
              <div className="w-full md:w-80 space-y-6">
                 <div className="aspect-[3/4] bg-brand-pink rounded-[2rem] border-2 border-dashed border-brand-purple/20 flex flex-col items-center justify-center relative overflow-hidden group">
                    {newProduct.image ? (
                      <img src={newProduct.image} className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <ImageIcon className="w-12 h-12 text-brand-purple/20 mb-4" />
                        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-purple/40">Upload Reference</span>
                      </>
                    )}
                    <input 
                      type="file" 
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                    />
                    {analyzing && (
                      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                        <Loader2 className="w-10 h-10 text-brand-purple animate-spin" />
                        <span className="text-[10px] font-bold text-brand-purple uppercase tracking-widest">AI Characterizing...</span>
                      </div>
                    )}
                 </div>
                 <div className="bg-brand-magenta/5 border border-brand-magenta/10 p-4 rounded-2xl">
                    <div className="flex items-center gap-2 text-brand-magenta mb-1">
                      <Sparkles className="w-3 h-3" />
                      <span className="text-[8px] font-bold uppercase tracking-widest italic">AI Smart Feature</span>
                    </div>
                    <p className="text-[10px] text-brand-purple/60 leading-relaxed italic">Upload an image and let our AI instantly extract name, fabric, category and pricing architecture.</p>
                 </div>
              </div>

              <div className="flex-1 space-y-8">
                 <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-serif text-brand-purple italic">Curate New Piece</h3>
                    <button onClick={() => setIsAdding(false)} className="text-brand-purple/40 hover:text-brand-purple">Close</button>
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Product Name</label>
                       <input 
                         value={newProduct.name}
                         onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                         className="w-full bg-brand-pink/50 border border-brand-purple/10 py-3 px-6 rounded-full text-sm outline-none font-bold text-brand-purple"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Category</label>
                       <select 
                         value={newProduct.category}
                         onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                         className="w-full bg-brand-pink/50 border border-brand-purple/10 py-3 px-6 rounded-full text-sm outline-none font-bold text-brand-purple"
                       >
                          <option value="dress">Dress</option>
                          <option value="coat">Coat</option>
                          <option value="bag">Bag</option>
                          <option value="shoe">Shoe</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Price (USD)</label>
                       <input 
                         value={newProduct.price}
                         onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                         className="w-full bg-brand-pink/50 border border-brand-purple/10 py-3 px-6 rounded-full text-sm outline-none font-bold text-brand-purple"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Fabric</label>
                       <input 
                         value={newProduct.fabric}
                         onChange={e => setNewProduct({...newProduct, fabric: e.target.value})}
                         className="w-full bg-brand-pink/50 border border-brand-purple/10 py-3 px-6 rounded-full text-sm outline-none font-bold text-brand-purple"
                       />
                    </div>
                    <div className="col-span-2 space-y-2">
                       <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-purple/40 ml-4">Description</label>
                       <textarea 
                         rows={4}
                         value={newProduct.description}
                         onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                         className="w-full bg-brand-pink/50 border border-brand-purple/10 py-4 px-6 rounded-[1.5rem] text-sm outline-none text-brand-purple/70 leading-relaxed"
                       />
                    </div>
                 </div>

                 <button onClick={handleSave} className="btn-primary w-full py-5">
                    Commit To Inventory
                    <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
           </motion.div>
        </div>
      )}
    </div>
  );
};
