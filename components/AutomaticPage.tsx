
import React, { useState } from 'react';
import { 
  Wand2, 
  Sparkles, 
  ArrowRight, 
  Loader2, 
  RefreshCw,
  ShoppingBag,
  Leaf,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Zap
} from 'lucide-react';
import { findBetterAlternatives } from '../services/geminiService';
import { AlternativeResult } from '../types';
import { useChat } from './ChatContext';

const AutomaticPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AlternativeResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { setChatContext } = useChat();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await findBetterAlternatives(query);
      setResult(data);
      setChatContext(data, "Alternative Suggestions");
    } catch (err) {
      console.error(err);
      setError("We couldn't find good alternatives for this product right now. Please check the spelling or try a more specific product name.");
    } finally {
      setLoading(false);
    }
  };

  const examples = ['Tide Pods', 'Doritos', 'Head & Shoulders', 'Diet Coke', 'Neutrogena Wipes'];

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
         <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        {!result && !loading && (
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 text-xs font-bold uppercase tracking-wide mb-6">
              <Wand2 size={14} className="text-purple-600" /> Automatic Switcher
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
              Upgrade your routine <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">automatically.</span>
            </h1>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              Tell us what you use. We'll find a cleaner, safer, and healthier version instantly.
            </p>

             {/* Why This Matters - Highlighted */}
             <div className="max-w-3xl mx-auto bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-gray-200 shadow-sm text-left mb-10">
                <div className="flex items-start gap-4">
                   <div className="bg-purple-100 p-2 rounded-full text-purple-600 mt-1">
                      <Zap size={20} />
                   </div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-lg mb-1">Why use Automatic Switch?</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Knowing a product is "bad" is stressful if you don't know what to buy instead. This feature solves the research fatigue by <strong>closing the loop</strong>—automatically connecting you with vetted, safer alternatives so you can make a positive change immediately without spending hours reading labels.
                      </p>
                   </div>
                </div>
             </div>

          </div>
        )}

        {/* Input Section */}
        <div className={`transition-all duration-500 ${result || loading ? 'mb-10' : 'mb-20'}`}>
           <div className="bg-white p-2 md:p-3 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 max-w-2xl mx-auto">
             <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. 'Old Spice Deodorant' or 'Cheetos'"
                    className="w-full h-14 pl-6 pr-4 rounded-3xl bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-medium text-lg border border-transparent"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="h-14 px-8 bg-gray-900 hover:bg-black text-white rounded-3xl font-bold transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : <><Sparkles size={18} /> Find Better</>}
                </button>
             </form>
           </div>
           
           {/* Quick Chips */}
           {!result && !loading && (
             <div className="flex flex-wrap justify-center gap-2 mt-6 animate-fade-in-up [animation-delay:200ms]">
               <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2 py-2">Try:</span>
               {examples.map(ex => (
                 <button 
                   key={ex}
                   onClick={() => { setQuery(ex); }}
                   className="px-4 py-1.5 bg-white border border-gray-200 text-gray-500 rounded-full text-sm font-medium hover:border-emerald-300 hover:text-emerald-600 transition-colors"
                 >
                   {ex}
                 </button>
               ))}
             </div>
           )}

           {error && (
             <div className="text-center mt-6 p-4 bg-red-50 text-red-600 rounded-xl max-w-lg mx-auto border border-red-100 animate-fade-in">
               <AlertTriangle className="inline-block mr-2" size={18} />
               {error}
             </div>
           )}
        </div>

        {/* --- RESULTS AREA --- */}
        {result && (
          <div className="animate-fade-in-up">
            
            <div className="text-center mb-12">
               <h3 className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-2">Original Product</h3>
               <div className="inline-flex items-center gap-3 bg-gray-200/50 px-6 py-3 rounded-2xl text-gray-500 font-medium line-through decoration-red-400 decoration-2">
                  {result.originalProduct}
               </div>
               <div className="mt-4">
                  <ArrowRight className="mx-auto text-gray-300 rotate-90 md:rotate-90" size={32} />
               </div>
            </div>

            <h2 className="text-3xl font-black text-gray-900 text-center mb-10">
              We found <span className="text-emerald-600">{result.alternatives.length} Better Options</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
               {result.alternatives.map((alt, idx) => (
                 <div 
                   key={idx}
                   className="bg-white rounded-[2rem] border border-gray-100 shadow-lg shadow-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group flex flex-col"
                 >
                    {/* Top Badge */}
                    <div className="bg-emerald-50 p-4 border-b border-emerald-100 flex items-center justify-between">
                       <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                         <ShieldCheck size={14} /> Recommended
                       </span>
                       <span className="bg-white text-emerald-600 text-[10px] font-bold px-2 py-1 rounded-lg border border-emerald-100 shadow-sm">
                         {alt.scoreImprovement}
                       </span>
                    </div>

                    <div className="p-8 flex-1 flex flex-col">
                       <div className="mb-6">
                         <h4 className="text-sm font-bold text-gray-400 mb-1">{alt.brand}</h4>
                         <h3 className="text-2xl font-black text-gray-900 leading-tight">{alt.name}</h3>
                       </div>

                       <div className="mb-6">
                         <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold border border-blue-100 mb-4">
                           {alt.keyImprovement}
                         </div>
                         <p className="text-gray-600 text-sm leading-relaxed">
                           {alt.whyBetter}
                         </p>
                       </div>

                       <div className="mt-auto pt-6 border-t border-gray-50">
                         <button className="w-full py-3 rounded-xl bg-gray-900 text-white font-bold text-sm group-hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">
                           <ShoppingBag size={16} /> Find Online
                         </button>
                       </div>
                    </div>
                 </div>
               ))}
            </div>

            <div className="flex justify-center mt-16">
               <button 
                 onClick={() => { setResult(null); setQuery(''); setChatContext(null, ''); }}
                 className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold transition-colors"
               >
                 <RefreshCw size={16} /> Switch Another Product
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AutomaticPage;
