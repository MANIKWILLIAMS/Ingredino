import React, { useState } from 'react';
import { ProductAnalysis, SearchGroundingResult, Ingredient } from '../types';
import { 
  AlertTriangle, 
  CheckCircle, 
  Search, 
  ChevronRight, 
  Info, 
  ShieldAlert, 
  ExternalLink,
  BookOpen,
  Filter,
  ThumbsUp,
  ThumbsDown,
  Activity,
  ScanSearch,
  Gavel,
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { searchProductWebInfo } from '../services/geminiService';

interface AnalysisDashboardProps {
  data: ProductAnalysis;
  imagePreview: string;
  onReset: () => void;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ data, imagePreview, onReset }) => {
  const [activeTab, setActiveTab] = useState<'ingredients' | 'health'>('ingredients');
  const [searchResult, setSearchResult] = useState<SearchGroundingResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [expandedIngredient, setExpandedIngredient] = useState<string | null>(null);
  const [ingredientFilter, setIngredientFilter] = useState<'all' | 'risky' | 'caution' | 'safe'>('all');
  const [showScoreDetails, setShowScoreDetails] = useState(false);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 border-emerald-500';
    if (score >= 50) return 'text-amber-600 border-amber-500';
    return 'text-red-600 border-red-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 50) return 'Moderate';
    return 'Poor';
  };

  const filteredIngredients = data.ingredients.filter(ing => {
    if (ingredientFilter === 'all') return true;
    if (ingredientFilter === 'risky') return ing.healthRisk === 'hazardous';
    if (ingredientFilter === 'caution') return ing.healthRisk === 'caution';
    if (ingredientFilter === 'safe') return ing.healthRisk === 'safe';
    return true;
  });

  const stats = {
    total: data.ingredients.length,
    risky: data.ingredients.filter(i => i.healthRisk === 'hazardous').length,
    caution: data.ingredients.filter(i => i.healthRisk === 'caution').length,
    safe: data.ingredients.filter(i => i.healthRisk === 'safe').length,
  };

  const handleSearch = async () => {
    setIsSearching(true);
    try {
      const result = await searchProductWebInfo(`${data.brand} ${data.productName} health review safety`);
      setSearchResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto pb-12 animate-fade-in-up">
      {/* --- HERO SECTION --- */}
      <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden mb-8">
        <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Product Image & Score */}
          <div className="lg:col-span-4 flex flex-col gap-6">
             <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-gray-50 rounded-2xl transform rotate-2 group-hover:rotate-1 transition-transform"></div>
                <img 
                  src={imagePreview} 
                  alt="Product" 
                  className="relative z-10 w-full h-80 object-contain bg-white rounded-2xl border border-gray-100 shadow-sm p-4" 
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-3 py-1 bg-gray-900 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    {data.category}
                  </span>
                </div>
             </div>
             
             {/* Score Card Mobile/Desktop */}
             <div 
               className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors relative"
               onClick={() => setShowScoreDetails(!showScoreDetails)}
               title="Click to see how this score was calculated"
             >
                <div>
                   <div className="flex items-center gap-1 mb-1">
                     <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">Safety Score</p>
                     <HelpCircle size={14} className="text-gray-400" />
                   </div>
                   <h3 className={`text-4xl font-black ${getScoreColor(data.overallHealthScore).split(' ')[0]}`}>
                     {data.overallHealthScore}<span className="text-xl text-gray-400">/100</span>
                   </h3>
                   <p className="text-sm font-semibold text-gray-400 mt-1">{getScoreLabel(data.overallHealthScore)} Quality</p>
                </div>
                <div className="relative w-24 h-24">
                   <svg className="w-full h-full transform -rotate-90">
                     <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-200" />
                     <circle 
                       cx="48" cy="48" r="40" 
                       stroke="currentColor" 
                       strokeWidth="8" 
                       fill="transparent" 
                       strokeDasharray={251.2} 
                       strokeDashoffset={251.2 - (251.2 * data.overallHealthScore) / 100} 
                       className={`${getScoreColor(data.overallHealthScore).split(' ')[0]} transition-all duration-1000 ease-out`} 
                     />
                   </svg>
                </div>
                
                {/* Score Reason Popover */}
                {showScoreDetails && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-30 animate-fade-in-up">
                    <h4 className="font-bold text-gray-900 text-sm mb-2 flex items-center gap-2">
                       <Activity size={14} className="text-indigo-500"/> Calculation Logic
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
                      {data.scoreReasoning || "Calculated based on ingredient risk analysis."}
                    </p>
                  </div>
                )}
             </div>
          </div>

          {/* Right: Info & Stats */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="mb-6">
              <h2 className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-2">{data.brand}</h2>
              <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-4">{data.productName}</h1>
              
              {/* Description & Usability Box */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 p-5 rounded-xl flex gap-4">
                 <BookOpen className="text-emerald-500 flex-shrink-0 mt-1" size={24} />
                 <div>
                   <h3 className="font-bold text-emerald-900 mb-1">Product Description & Usability</h3>
                   <p className="text-emerald-800/80 leading-relaxed">{data.summary}</p>
                 </div>
              </div>
            </div>

            {/* Pros & Cons Grid */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
               <div className="bg-emerald-50/50 rounded-xl p-5 border border-emerald-100">
                  <h4 className="flex items-center gap-2 font-bold text-emerald-800 mb-3">
                    <ThumbsUp size={18} /> Highlights
                  </h4>
                  <ul className="space-y-2">
                    {data.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-emerald-700">
                        <CheckCircle size={14} className="mt-0.5 flex-shrink-0" /> {pro}
                      </li>
                    ))}
                    {data.pros.length === 0 && <li className="text-sm text-gray-400 italic">No specific highlights found.</li>}
                  </ul>
               </div>

               <div className="bg-red-50/50 rounded-xl p-5 border border-red-100">
                  <h4 className="flex items-center gap-2 font-bold text-red-800 mb-3">
                    <ThumbsDown size={18} /> Concerns
                  </h4>
                  <ul className="space-y-2">
                    {data.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                        <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" /> {con}
                      </li>
                    ))}
                     {data.cons.length === 0 && <li className="text-sm text-gray-400 italic">No major concerns detected.</li>}
                  </ul>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- TABS & CONTENT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* Ingredients List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Filter size={20} className="text-gray-400"/> Composition ({stats.total})
              </h3>
              
              <div className="flex flex-wrap bg-gray-100 p-1 rounded-lg">
                <button 
                  onClick={() => setIngredientFilter('all')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${ingredientFilter === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  All <span className="text-gray-400 font-normal">({stats.total})</span>
                </button>
                <button 
                  onClick={() => setIngredientFilter('risky')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${ingredientFilter === 'risky' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Risky <span className={`${ingredientFilter === 'risky' ? 'text-red-300' : 'text-gray-400'} font-normal`}>({stats.risky})</span>
                </button>
                <button 
                  onClick={() => setIngredientFilter('caution')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${ingredientFilter === 'caution' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Caution <span className={`${ingredientFilter === 'caution' ? 'text-amber-300' : 'text-gray-400'} font-normal`}>({stats.caution})</span>
                </button>
                 <button 
                  onClick={() => setIngredientFilter('safe')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${ingredientFilter === 'safe' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Safe <span className={`${ingredientFilter === 'safe' ? 'text-emerald-300' : 'text-gray-400'} font-normal`}>({stats.safe})</span>
                </button>
              </div>
            </div>

            <div className="max-h-[800px] overflow-y-auto custom-scrollbar p-6">
               {filteredIngredients.length === 0 ? (
                 <div className="text-center py-10 text-gray-400">
                   <p>No ingredients found matching this filter.</p>
                 </div>
               ) : (
                 <div className="space-y-4">
                   {filteredIngredients.map((ing, idx) => (
                     <div 
                       key={idx}
                       className={`border rounded-xl transition-all duration-200 group ${
                         expandedIngredient === ing.name 
                          ? 'border-indigo-200 bg-indigo-50/20 shadow-md scale-[1.01]' 
                          : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                       }`}
                     >
                       <div 
                         className="flex items-center justify-between p-4 cursor-pointer"
                         onClick={() => setExpandedIngredient(expandedIngredient === ing.name ? null : ing.name)}
                       >
                         <div className="flex items-center gap-4 flex-1">
                           <div className={`w-1.5 h-12 rounded-full flex-shrink-0 ${
                              ing.healthRisk === 'hazardous' ? 'bg-red-500' : 
                              ing.healthRisk === 'caution' ? 'bg-amber-500' : 
                              ing.healthRisk === 'safe' ? 'bg-emerald-500' : 'bg-gray-300'
                           }`}></div>
                           <div className="flex-1">
                              <div className="flex items-center flex-wrap gap-2">
                                <h4 className="font-bold text-gray-800 text-sm md:text-base">{ing.name}</h4>
                              </div>
                              <p className="text-xs text-gray-500 line-clamp-1">{ing.purpose}</p>
                           </div>
                         </div>
                         <div className="flex items-center gap-3">
                           {ing.healthRisk === 'hazardous' && <span className="hidden md:inline-flex px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg items-center gap-1"><ShieldAlert size={10} /> Avoid</span>}
                           {ing.healthRisk === 'caution' && <span className="hidden md:inline-flex px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-lg items-center gap-1"><AlertTriangle size={10} /> Moderate</span>}
                           {ing.healthRisk === 'safe' && <span className="hidden md:inline-flex px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg items-center gap-1"><CheckCircle size={10} /> Safe</span>}
                           {ing.healthRisk === 'unknown' && <span className="hidden md:inline-flex px-2 py-1 bg-gray-100 text-gray-500 text-xs font-bold rounded-lg items-center gap-1"><Info size={10} /> Unknown</span>}
                           
                           <ChevronRight 
                             size={18} 
                             className={`text-gray-300 transition-transform duration-300 group-hover:text-indigo-400 ${expandedIngredient === ing.name ? 'rotate-90 text-indigo-500' : ''}`} 
                           />
                         </div>
                       </div>
                       
                       {expandedIngredient === ing.name && (
                         <div className="px-4 pb-4 pl-9 md:pl-10 mx-2 md:mx-4 border-l-2 border-indigo-100 space-y-3">
                           
                           {/* Description */}
                           <div className="text-sm text-gray-600 leading-relaxed bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                             <div className="flex items-start gap-2">
                               <Info size={14} className="mt-0.5 text-indigo-500 flex-shrink-0" />
                               <div>
                                 <span className="font-semibold text-gray-700 block mb-1">About this ingredient:</span>
                                 {ing.description}
                               </div>
                             </div>
                           </div>

                           {/* Regulatory Info */}
                           {ing.regulatoryStatus && ing.regulatoryStatus !== "No reliable information available." && (
                             <div className="text-sm text-red-600 leading-relaxed bg-red-50 p-3 rounded-lg border border-red-100">
                               <div className="flex items-start gap-2">
                                 <Gavel size={14} className="mt-0.5 text-red-500 flex-shrink-0" />
                                 <div>
                                   <span className="font-bold block mb-1">Regulatory Status:</span>
                                   {ing.regulatoryStatus}
                                   {ing.citation && (
                                     <div className="flex items-center gap-2 text-xs text-red-400 mt-1">
                                       <BookOpen size={10} />
                                       <span className="italic">{ing.citation}</span>
                                     </div>
                                   )}
                                 </div>
                               </div>
                             </div>
                           )}

                           {/* No Info State */}
                           {ing.healthRisk === 'unknown' && (
                             <div className="text-xs text-gray-400 italic pl-1">
                               No reliable information available after cross-referencing safety databases.
                             </div>
                           )}

                         </div>
                       )}
                     </div>
                   ))}
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* Sidebar: Allergens ONLY */}
        <div className="flex flex-col gap-6">
           
           {/* Allergens Card */}
           <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 h-fit">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Activity size={20} className="text-rose-500" /> Allergens
              </h3>
              <div className="flex flex-wrap gap-2">
                 {data.allergens.length > 0 ? (
                    data.allergens.map((allergen, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-rose-50 text-rose-700 rounded-lg text-sm font-bold border border-rose-100">
                        {allergen}
                      </span>
                    ))
                  ) : (
                    <div className="w-full py-4 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-400 text-sm">
                      No common allergens detected
                    </div>
                  )}
              </div>
           </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION: PRODUCT SCANNER --- */}
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 mb-12 animate-fade-in-up">
         <div className="max-w-3xl mx-auto">
            <div className="mb-8 text-center">
              <h3 className="font-bold text-gray-900 text-xl mb-3 flex items-center justify-center gap-2">
                  <ScanSearch size={24} className="text-blue-500"/> Product Scanner
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-lg mx-auto">
                Search the web for recent recalls, news, and detailed safety reviews to verify product claims.
              </p>
            </div>
            
            <div className="flex justify-center mb-6">
              <button 
                onClick={handleSearch}
                disabled={isSearching}
                className="px-8 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold rounded-xl transition-all flex items-center gap-2 disabled:opacity-70 shadow-sm"
              >
                {isSearching ? <Activity className="animate-spin" size={18} /> : <Search size={18} />}
                {isSearching ? 'Scanning Web...' : 'Scan Web for Recalls & Reviews'}
              </button>
            </div>

            {/* Web Results Area */}
            {searchResult && (
              <div className="animate-fade-in-up bg-gray-50 p-6 rounded-xl border border-gray-100">
                  <div className="prose prose-sm text-gray-600 mb-4 text-sm leading-relaxed">
                    {searchResult.text}
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {searchResult.sources.slice(0, 4).map((source, idx) => (
                        <a 
                          key={idx}
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-white hover:bg-blue-50 rounded-lg border border-gray-200 transition-all group"
                        >
                          <span className="text-sm font-bold text-gray-700 truncate w-4/5 group-hover:text-blue-700">{source.title}</span>
                          <ExternalLink size={14} className="text-gray-400 group-hover:text-blue-500" />
                        </a>
                    ))}
                  </div>
              </div>
            )}
         </div>
      </div>

      {/* --- RESET BUTTON --- */}
      <div className="flex justify-center pb-8">
        <button 
            onClick={onReset}
            className="px-6 py-2 bg-gray-900 text-white text-sm font-bold rounded-full shadow-md hover:bg-black hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2"
        >
            <RefreshCw size={16} /> Scan Another Product
        </button>
      </div>

    </div>
  );
};

export default AnalysisDashboard;