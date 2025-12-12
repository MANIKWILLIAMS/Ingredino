
import React, { useState } from 'react';
import { 
  Search, 
  Loader2, 
  Newspaper, 
  ExternalLink, 
  ShoppingBag, 
  Beaker, 
  TrendingUp,
  ShieldAlert,
  FileText, 
  Flame,
  ArrowRight,
  Lightbulb,
  Globe,
  Database,
  Info
} from 'lucide-react';
import { searchProductMetadata } from '../services/geminiService';
import { ProductInfoResult } from '../types';
import { useChat } from './ChatContext';

const ProductSearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProductInfoResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { setChatContext } = useChat();

  const performSearch = async (searchTerm: string) => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await searchProductMetadata(searchTerm);
      setResult(data);
      setChatContext(data, "Product Search Results");
    } catch (err) {
      console.error(err);
      setError("Could not find information for this product. Please check spelling and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  const handleQuickSearch = (term: string) => {
    setQuery(term);
    performSearch(term);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header - Only visible when idle */}
        {!result && !loading && (
          <div className="text-center mb-10 animate-fade-in-up">
            
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Search or Find the Best.</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10">
              Find the latest news for specific products, or ask us to find the best, safest product in any category.
            </p>

            {/* How It Works Steps */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8 text-left">
               <div className="relative group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-2">
                     <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">1</span>
                     <h4 className="font-bold text-gray-900 text-sm"><ShoppingBag size={16} className="inline mr-1 text-blue-500"/> Brand or Category</h4>
                  </div>
                  <p className="text-xs text-gray-500 pl-11 leading-relaxed">Enter a product name OR a category (e.g. "Best Body Wash").</p>
               </div>
               <div className="relative group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-2">
                     <span className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-sm">2</span>
                     <h4 className="font-bold text-gray-900 text-sm"><Globe size={16} className="inline mr-1 text-purple-500"/> Deep Scan</h4>
                  </div>
                  <p className="text-xs text-gray-500 pl-11 leading-relaxed">We crawl the deep web for recalls, lawsuits, and ingredient lists.</p>
               </div>
               <div className="relative group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-2">
                     <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">3</span>
                     <h4 className="font-bold text-gray-900 text-sm"><ShieldAlert size={16} className="inline mr-1 text-emerald-500"/> Verify Safety</h4>
                  </div>
                  <p className="text-xs text-gray-500 pl-11 leading-relaxed">See the real consensus and safety data beyond the marketing.</p>
               </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className={`bg-white p-6 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 transition-all duration-500 ${result || loading ? 'mb-8' : 'mb-16'}`}>
          <form onSubmit={handleFormSubmit} className="flex flex-col md:flex-row gap-4 items-center">
            
            {/* Unified Input */}
            <div className="w-full relative group">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-4 mb-1 block">Brand & Product Name</label>
               <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. 'Olaplex No.3' OR 'Best Body Wash'..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-medium text-lg"
              />
              <ShoppingBag className="absolute left-4 top-[2.8rem] text-gray-400" size={20} />
            </div>
            
            <button 
              type="submit"
              disabled={loading || !query.trim()}
              className="w-full md:w-auto px-8 py-4 mt-5 md:mt-0 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black disabled:opacity-50 transition-colors shadow-lg flex items-center justify-center gap-2 flex-shrink-0 h-auto self-end"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Search'}
            </button>
          </form>
          {error && <p className="text-red-500 text-center mt-4 text-sm font-medium">{error}</p>}
        </div>

        {/* --- EMPTY STATE CONTENT --- */}
        {!result && !loading && (
          <div className="animate-fade-in-up [animation-delay:200ms]">
            
            {/* Why Search Matters */}
            <div className="mb-12 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
               <div className="flex-1">
                 <h3 className="text-xl font-bold text-gray-900 mb-2">Why investigate product history?</h3>
                 <p className="text-gray-600 leading-relaxed">
                   <strong>Brands change formulations silently.</strong> A product you trusted last year might now contain cheaper fillers or different preservatives. 
                   Furthermore, safety recalls are often buried in legal notices. <br/><br/>
                   <strong>You must use this search</strong> to check for:
                 </p>
                 <ul className="mt-4 space-y-2 inline-block text-left">
                    <li className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                      <ShieldAlert size={16} className="text-red-500"/> Active government recalls
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                      <TrendingUp size={16} className="text-blue-500"/> Recent formulation changes
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                      <Newspaper size={16} className="text-purple-500"/> Class-action lawsuits regarding safety
                    </li>
                 </ul>
               </div>
               <div className="w-full md:w-1/3 bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col items-center justify-center">
                   <Info className="w-10 h-10 text-gray-400 mb-3" />
                   <p className="text-xs text-gray-500 text-center leading-relaxed">
                     We crawl trusted news sources and official databases to give you the full picture before you buy.
                   </p>
               </div>
            </div>

            {/* Trending Section */}
            <div className="mb-12 text-center">
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center justify-center gap-2">
                 <TrendingUp size={14} /> Trending Investigations
               </h3>
               <div className="flex flex-wrap justify-center gap-3">
                  {[
                    'Best Sunscreen 2025',
                    'Olaplex No. 3', 
                    'Safe Baby Soap',
                    'Prime Hydration', 
                    'Impossible Burger', 
                    'Neutrogena Hydro Boost', 
                    'Diet Coke'
                  ].map(item => (
                      <button 
                        key={item}
                        onClick={() => handleQuickSearch(item)}
                        className="group px-5 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-600 hover:border-blue-300 hover:text-blue-600 hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-2"
                      >
                        <Flame size={14} className="text-gray-300 group-hover:text-orange-500 transition-colors" /> {item}
                      </button>
                  ))}
               </div>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
               {/* Card 1: Recalls */}
               <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6 text-red-500">
                     <ShieldAlert size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Recall Radar</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                     Instantly check if a product has been recently flagged by FDA or EU safety commissions for contamination.
                  </p>
               </div>

               {/* Card 2: Ingredients */}
               <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-500">
                     <FileText size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Digital Label</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                     Access full ingredient lists and nutritional info even if you don't have the physical package handy.
                  </p>
               </div>

               {/* Card 3: News */}
               <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
                     <Newspaper size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">News Scanner</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                     We aggregate recent news articles to show you public sentiment, lawsuits, and brand controversy.
                  </p>
               </div>
            </div>
          </div>
        )}

        {/* --- RESULTS DISPLAY --- */}
        {result && (
          <div className="animate-fade-in-up bg-white rounded-[2rem] border border-gray-100 shadow-lg overflow-hidden p-8 md:p-12">
             
             {/* Product Content - No Image Column */}
             <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                   <span className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider border border-gray-200">
                     {result.brand}
                   </span>
                   <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-200">
                     {result.category}
                   </span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight tracking-tight">{result.productName}</h2>
                
                <div className="bg-gray-50/50 p-8 rounded-2xl border border-gray-100 mb-10">
                   <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Product Description & Verdict</h3>
                   <div className="prose prose-lg text-gray-700 leading-relaxed max-w-none mb-6">
                     <p>{result.description}</p>
                   </div>

                   {/* Ingredients List Section */}
                   {result.ingredients && result.ingredients.length > 0 && (
                     <div className="mt-6 pt-6 border-t border-gray-200/60">
                       <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                         <Beaker size={14} /> Ingredients
                       </h3>
                       <div className="flex flex-wrap gap-2">
                         {result.ingredients.map((ing, i) => (
                           <span key={i} className="px-3 py-1 bg-white text-gray-600 border border-gray-200 rounded-lg text-sm font-medium shadow-sm">
                             {ing}
                           </span>
                         ))}
                       </div>
                     </div>
                   )}
                </div>
                
                {/* News Section */}
                <div className="pt-8 border-t border-gray-100">
                  <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-6 flex items-center gap-2">
                     <Newspaper size={18} /> Latest News
                  </h3>
                  <ul className="grid gap-4">
                     {result.latestNews.length > 0 ? (
                       result.latestNews.map((news, i) => (
                         <li key={i} className="group">
                           <a 
                             href={news.url} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all"
                           >
                             <div className="mt-1.5 w-2 h-2 bg-blue-400 rounded-full flex-shrink-0 group-hover:bg-blue-600 transition-colors"></div>
                             <div className="flex-1">
                               <span className="font-bold text-lg text-gray-900 group-hover:text-blue-700 block mb-2 transition-colors">
                                 {news.title}
                               </span>
                               <span className="text-xs font-bold text-gray-400 flex items-center gap-1 uppercase tracking-wider">
                                 {news.sourceName} <ExternalLink size={10} />
                               </span>
                             </div>
                           </a>
                         </li>
                       ))
                     ) : (
                       <li className="text-gray-400 italic p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                         No recent news updates found for this product.
                       </li>
                     )}
                  </ul>
                </div>
             </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default ProductSearchPage;
