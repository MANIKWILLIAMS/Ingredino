
import React, { useState } from 'react';
import { 
  Search, 
  Loader2, 
  ShieldCheck, 
  AlertTriangle, 
  ShieldAlert, 
  FileText, 
  AlertOctagon, 
  Package, 
  Landmark, 
  CheckCircle2, 
  ScanLine, 
  Info,
  Beaker,
  Zap,
  Leaf,
  Droplets,
  HelpCircle,
  Keyboard,
  ScanEye,
  FileBadge,
  Quote
} from 'lucide-react';
import { checkIngredientSafety } from '../services/geminiService';
import { IngredientDetailedAnalysis } from '../types';
import { useChat } from './ChatContext';

const CheckPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [productContext, setProductContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IngredientDetailedAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { setChatContext } = useChat();

  const executeSearch = async (term: string, context: string) => {
    if (!term.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await checkIngredientSafety(term, context);
      setResult(data);
      setChatContext(data, "Ingredient Check");
    } catch (err) {
      console.error(err);
      setError("Could not analyze this ingredient. Please try checking the spelling or try another term.");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(query, productContext);
  };

  const handleQuickSearch = (term: string) => {
    setQuery(term);
    executeSearch(term, productContext);
  };

  const getStatusColor = (rating: string) => {
    switch (rating) {
      case 'safe': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'caution': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'hazardous': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-gray-600 bg-gray-50 border-gray-100';
    }
  };

  const getStatusIcon = (rating: string) => {
    switch (rating) {
      case 'safe': return <ShieldCheck className="w-12 h-12 text-emerald-500" />;
      case 'caution': return <AlertTriangle className="w-12 h-12 text-amber-500" />;
      case 'hazardous': return <ShieldAlert className="w-12 h-12 text-red-500" />;
      default: return <Info className="w-12 h-12 text-gray-400" />;
    }
  };

  // Helper to parse bold text (**text**)
  const parseBold = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  // Cleaner RichTextRenderer
  const RichTextRenderer = ({ text }: { text: string }) => {
    if (!text) return null;

    return (
      <div className="space-y-3 text-gray-600">
        {text.split('\n').map((line, i) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={i} className="h-1"></div>;

          if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('*')) {
            return (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-2 w-1.5 h-1.5 bg-gray-300 rounded-full flex-shrink-0"></div>
                <span className="leading-relaxed">{parseBold(trimmed.substring(1).trim())}</span>
              </div>
            );
          }

          return (
            <p key={i} className="leading-relaxed">
              {parseBold(trimmed)}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Header - Only show if not loading or showing results to keep focus */}
        {!result && !loading && (
          <div className="text-center mb-10 animate-fade-in-up">
            
            <h1 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">Ingredient Check</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10">
              Get instant, science-backed safety profiles for any ingredient.
            </p>

            {/* Steps Guide */}
            <div className="grid md:grid-cols-3 gap-6 text-left mb-6">
               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                     <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">1</span>
                     <h4 className="font-bold text-gray-900 text-sm"><Keyboard size={16} className="inline mr-1"/> Input Name</h4>
                  </div>
                  <p className="text-xs text-gray-500 pl-11">Type the name of any chemical or additive found on a label.</p>
               </div>
               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                     <span className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">2</span>
                     <h4 className="font-bold text-gray-900 text-sm"><ScanEye size={16} className="inline mr-1"/> Add Context</h4>
                  </div>
                  <p className="text-xs text-gray-500 pl-11">Specify if it's in food, skincare, or cleaning products.</p>
               </div>
               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                     <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">3</span>
                     <h4 className="font-bold text-gray-900 text-sm"><FileBadge size={16} className="inline mr-1"/> Safety Check</h4>
                  </div>
                  <p className="text-xs text-gray-500 pl-11">Retrieve toxicology reports and regulatory limits instantly.</p>
               </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className={`bg-white p-6 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 transition-all duration-500 ${result || loading ? 'mb-8' : 'mb-16'}`}>
          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Input 1: Ingredient */}
            <div className="md:col-span-5 relative group">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-4 mb-1 block">Ingredient Name</label>
               <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Sodium Lauryl Sulfate"
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all font-medium"
              />
              <Search className="absolute left-4 top-9 text-gray-400" size={18} />
            </div>

            {/* Input 2: Product Context (Optional) */}
            <div className="md:col-span-5 relative group">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-4 mb-1 block">Context (e.g. Shampoo, Soda)</label>
               <input
                type="text"
                value={productContext}
                onChange={(e) => setProductContext(e.target.value)}
                placeholder="Optional context..."
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium"
              />
              <ScanLine className="absolute left-4 top-9 text-gray-400" size={18} />
            </div>
            
            <div className="md:col-span-2 flex items-end">
                <button 
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="w-full bg-gray-900 text-white h-[50px] rounded-2xl font-bold hover:bg-black disabled:opacity-50 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'Check'}
                </button>
            </div>
          </form>
          {error && <p className="text-red-500 text-center mt-4 text-sm font-medium">{error}</p>}
        </div>

        {/* --- EMPTY STATE CONTENT --- */}
        {!result && !loading && (
          <div className="animate-fade-in-up [animation-delay:200ms]">
            
            {/* Why This Matters Section */}
            <div className="mb-10 text-center">
               <div className="inline-flex items-center justify-center gap-2 mb-4 bg-white px-6 py-2 rounded-full border border-gray-200 shadow-sm">
                 <Quote size={16} className="text-indigo-500" />
                 <span className="font-bold text-gray-700 text-sm">Why check individual ingredients?</span>
               </div>
               <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  <strong>Context changes toxicity.</strong> A chemical like <em>Citric Acid</em> is a safe preservative in juice but can be a harsh irritant in a face serum. Using this tool ensures you understand not just "what" an ingredient is, but "if" it is safe for your specific use case.
               </p>
            </div>

            {/* Quick Actions / Popular Searches */}
            <div className="mb-12">
               <h3 className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Common Searches</h3>
               <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
                  {['Parabens', 'Titanium Dioxide', 'Red 40', 'Aspartame', 'Palm Oil', 'Phthalates', 'Sodium Lauryl Sulfate', 'Formaldehyde'].map(item => (
                      <button 
                        key={item}
                        onClick={() => handleQuickSearch(item)}
                        className="px-5 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-600 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md hover:-translate-y-0.5 transition-all"
                      >
                        {item}
                      </button>
                  ))}
               </div>
            </div>

            {/* Educational Category Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                {/* Card 1: Cosmetic Nasties */}
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-shadow group">
                   <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-6 text-rose-500 group-hover:scale-110 transition-transform">
                      <Droplets size={28} />
                   </div>
                   <h3 className="font-bold text-gray-900 text-lg mb-2">Cosmetic Villains</h3>
                   <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      Preservatives and surfactants in skincare can disrupt hormones or irritate sensitive skin.
                   </p>
                   <div className="flex gap-2 flex-wrap">
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded">Parabens</span>
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded">Sulfates</span>
                   </div>
                </div>

                {/* Card 2: Food Additives */}
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-shadow group">
                   <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 text-amber-500 group-hover:scale-110 transition-transform">
                      <Zap size={28} />
                   </div>
                   <h3 className="font-bold text-gray-900 text-lg mb-2">Food Additives</h3>
                   <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      Artificial colors and sweeteners often hide under complex names in processed foods.
                   </p>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded">E-Numbers</span>
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded">MSG</span>
                   </div>
                </div>

                {/* Card 3: Environmental */}
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-shadow group">
                   <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-500 group-hover:scale-110 transition-transform">
                      <Leaf size={28} />
                   </div>
                   <h3 className="font-bold text-gray-900 text-lg mb-2">Eco Hazards</h3>
                   <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      Ingredients that might be safe for you but devastating for the environment.
                   </p>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded">Microplastics</span>
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded">Palm Oil</span>
                   </div>
                </div>
            </div>
            
            {/* Pro Tip Box */}
             <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-[2rem] p-8 border border-blue-100 flex flex-col md:flex-row gap-6 items-start">
                <div className="bg-white p-3 rounded-full text-blue-600 shadow-sm flex-shrink-0">
                  <HelpCircle size={24} />
                </div>
                <div>
                   <h4 className="font-bold text-blue-900 text-lg mb-2">Did you know?</h4>
                   <p className="text-blue-800/80 leading-relaxed text-sm">
                      Scientific consensus changes. An ingredient deemed safe 20 years ago might now be flagged as a potential carcinogen. <strong>This tool searches live toxicology databases</strong> to give you the most up-to-date verdict, protecting you from outdated safety information.
                   </p>
                </div>
             </div>

          </div>
        )}

        {/* --- RESULTS DISPLAY --- */}
        {result && (
          <div className="animate-fade-in-up space-y-8">
            
            {/* 1. Main Profile Card */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-lg overflow-hidden">
               {/* Header Section */}
               <div className="bg-gray-50/50 p-8 border-b border-gray-100 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    {getStatusIcon(result.safetyRating)}
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-gray-900 capitalize mb-2">{result.name}</h2>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold border uppercase tracking-wide ${getStatusColor(result.safetyRating)}`}>
                        {result.safetyRating}
                    </span>
                  </div>
               </div>

               {/* Content Section */}
               <div className="p-8 md:p-10 space-y-10">
                  
                  {/* Function */}
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <FileText size={16} /> Function & Utility
                    </h4>
                    <RichTextRenderer text={result.function} />
                  </div>

                  <hr className="border-gray-100" />

                  {/* Risks */}
                  <div>
                    <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 ${result.safetyRating === 'safe' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      <AlertOctagon size={16} /> Risk Profile
                    </h4>
                    <RichTextRenderer text={result.risks} />
                  </div>

                  {/* Product Safeness (Context) - Only shows if relevant */}
                  {result.productSuitability && (
                    <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                       <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                         <ScanLine size={16} /> Product Safeness
                       </h4>
                       <p className="text-gray-800 text-lg font-medium leading-relaxed">
                         "{result.productSuitability}"
                       </p>
                    </div>
                  )}

                  <hr className="border-gray-100" />

                  {/* Regulatory */}
                  <div>
                     <h4 className="text-sm font-bold text-indigo-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Landmark size={16} /> Regulatory Status
                     </h4>
                     <RichTextRenderer text={result.regulatoryStatus} />
                  </div>
               </div>
            </div>

            {/* 2. Secondary Info Grid */}
            <div className="grid md:grid-cols-2 gap-8">
               {/* Found In */}
               <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
                  <h4 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-6 flex items-center gap-2">
                     <Package size={16} /> Found In
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.commonProducts.map((prod, i) => (
                      <span key={i} className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg text-xs font-bold border border-gray-200">
                        {prod}
                      </span>
                    ))}
                  </div>
               </div>

               {/* Sources */}
               <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
                  <h4 className="text-sm font-bold text-emerald-500 uppercase tracking-wider mb-6 flex items-center gap-2">
                     <CheckCircle2 size={16} /> Sources
                  </h4>
                  <ul className="space-y-3">
                    {result.sources.map((source, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                        <div className="mt-1.5 w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0"></div>
                        <span className="font-medium">{source}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CheckPage;
