
import React, { useState } from 'react';
import { 
  ArrowLeftRight, 
  Upload, 
  Type, 
  Loader2, 
  Trophy, 
  XCircle, 
  CheckCircle2, 
  Scale, 
  AlertCircle,
  Swords,
  Sparkles,
  Minus,
  Crown,
  ArrowRight,
  ShieldCheck,
  Zap,
  Microscope,
  MousePointer2,
  SplitSquareHorizontal,
  Lightbulb,
  ShoppingBag
} from 'lucide-react';
import { compareProducts, fileToGenerativePart } from '../services/geminiService';
import { ProductComparisonResult } from '../types';
import { useChat } from './ChatContext';

type InputMode = 'text' | 'image';

interface ProductInputState {
  mode: InputMode;
  text: string;
  imageFile: File | null;
  imagePreview: string | null;
}

const initialInputState: ProductInputState = {
  mode: 'text',
  text: '',
  imageFile: null,
  imagePreview: null,
};

const ComparePage: React.FC = () => {
  const [p1, setP1] = useState<ProductInputState>({ ...initialInputState });
  const [p2, setP2] = useState<ProductInputState>({ ...initialInputState });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProductComparisonResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { setChatContext } = useChat();

  const comparisonIdeas = [
    { 
      title: "The 'Healthy' Snack Duel", 
      desc: "Is that protein bar actually better than a candy bar?",
      p1: "Kind Bar Dark Chocolate", 
      p2: "Snickers Bar", 
      theme: "amber",
      icon: "🍫"
    },
    { 
      title: "Skincare: Save vs Splurge", 
      desc: "Does the $50 cream beat the $12 drugstore essential?",
      p1: "La Mer Moisturizing Cream", 
      p2: "Nivea Creme", 
      theme: "blue",
      icon: "💧"
    },
    { 
      title: "Milk Wars: Plant vs Cow", 
      desc: "Compare nutritional density and additive load.",
      p1: "Oatly Oat Milk", 
      p2: "Whole Milk", 
      theme: "emerald",
      icon: "🥛"
    }
  ];

  const handleImageUpload = (side: 1 | 2, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const preview = URL.createObjectURL(file);
      const update = { imageFile: file, imagePreview: preview };
      side === 1 ? setP1({ ...p1, ...update }) : setP2({ ...p2, ...update });
    }
  };

  const handleTextChange = (side: 1 | 2, text: string) => {
    side === 1 ? setP1({ ...p1, text }) : setP2({ ...p2, text });
  };

  const toggleMode = (side: 1 | 2, mode: InputMode) => {
    side === 1 ? setP1({ ...p1, mode }) : setP2({ ...p2, mode });
  };

  const executeComparison = async () => {
    if ((p1.mode === 'text' && !p1.text) || (p1.mode === 'image' && !p1.imageFile)) {
      setError("Please provide input for Product 1");
      return;
    }
    if ((p2.mode === 'text' && !p2.text) || (p2.mode === 'image' && !p2.imageFile)) {
      setError("Please provide input for Product 2");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Prepare Input 1
      const input1 = {
        type: p1.mode,
        value: p1.mode === 'text' ? p1.text : await fileToGenerativePart(p1.imageFile!),
        mimeType: p1.mode === 'image' ? p1.imageFile?.type : undefined
      };

      // Prepare Input 2
      const input2 = {
        type: p2.mode,
        value: p2.mode === 'text' ? p2.text : await fileToGenerativePart(p2.imageFile!),
        mimeType: p2.mode === 'image' ? p2.imageFile?.type : undefined
      };

      const data = await compareProducts(input1, input2);
      setResult(data);
      setChatContext(data, "Product Comparison");

    } catch (err) {
      console.error(err);
      setError("Failed to compare products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
         <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        {!result && !loading && (
          <div className="text-center mb-16 animate-fade-in-up">
            
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
              Which one wins?
            </h1>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto leading-relaxed mb-12">
              Pit two products against each other to find the <span className="text-emerald-600 font-bold">healthier</span> choice.
            </p>

            {/* Steps Guide */}
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto text-left">
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-gray-100 flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm shadow-md">1</div>
                 <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1"><MousePointer2 size={14}/> Select Rivals</h4>
                    <p className="text-[10px] text-gray-500">Input two products via text or image upload.</p>
                 </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-gray-100 flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-sm shadow-md">2</div>
                 <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1"><SplitSquareHorizontal size={14}/> Head-to-Head</h4>
                    <p className="text-[10px] text-gray-500">AI compares ingredients & benefits side-by-side.</p>
                 </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-gray-100 flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-md">3</div>
                 <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1"><Trophy size={14}/> The Verdict</h4>
                    <p className="text-[10px] text-gray-500">Get a clear winner recommendation based on safety.</p>
                 </div>
              </div>
            </div>

          </div>
        )}

        {/* Input Arena */}
        <div className={`relative ${result ? 'mb-12' : 'mb-16'}`}>
           
           <div className="grid md:grid-cols-2 gap-6 md:gap-12 relative">
             {/* Product 1 Card */}
             <InputCard 
               label="Contender A" 
               state={p1} 
               onModeChange={(m) => toggleMode(1, m)}
               onTextChange={(t) => handleTextChange(1, t)}
               onImageUpload={(e) => handleImageUpload(1, e)}
               theme="blue"
               isLocked={loading}
             />

             {/* VS Badge (Desktop: Center, Mobile: Hidden/Inline) */}
             <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl border-[6px] border-gray-50 text-gray-900 transform rotate-12">
                  <span className="font-black text-2xl italic bg-clip-text text-transparent bg-gradient-to-br from-blue-600 to-rose-600">VS</span>
                </div>
             </div>

             {/* Product 2 Card */}
             <InputCard 
               label="Contender B" 
               state={p2} 
               onModeChange={(m) => toggleMode(2, m)}
               onTextChange={(t) => handleTextChange(2, t)}
               onImageUpload={(e) => handleImageUpload(2, e)}
               theme="rose"
               isLocked={loading}
             />
           </div>

           {/* Mobile VS Badge */}
           <div className="md:hidden flex justify-center -mt-3 mb-3 relative z-20">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-gray-50">
                  <span className="font-black text-sm italic text-gray-400">VS</span>
              </div>
           </div>
        </div>

        {/* Action Button */}
        <div className="text-center mb-16 relative z-30">
            {error && (
              <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-bold mb-6 border border-red-100 animate-pulse">
                <AlertCircle size={16}/> {error}
              </div>
            )}
            
            <div className="flex justify-center">
              <button 
                onClick={executeComparison}
                disabled={loading}
                className={`
                  relative overflow-hidden group bg-gray-900 text-white text-lg font-bold px-12 py-5 rounded-2xl shadow-xl 
                  hover:shadow-2xl hover:bg-black hover:-translate-y-1 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                `}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={24} /> 
                    <span>Analyzing Matchup...</span>
                  </>
                ) : (
                  <>
                    <span>Start Comparison</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                {/* Button Shine Effect */}
                {!loading && <div className="absolute top-0 -left-full w-1/2 h-full bg-white/20 skew-x-[-20deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>}
              </button>
            </div>
        </div>

        {/* --- EMPTY STATE FILLER CONTENT --- */}
        {!result && !loading && (
          <div className="animate-fade-in-up [animation-delay:200ms]">
            
            {/* Inspiration Section */}
            <div className="mb-20">
              <div className="flex items-center justify-center gap-3 mb-10">
                 <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                    <Lightbulb size={20} className="fill-current" />
                 </div>
                 <h3 className="text-gray-900 font-bold uppercase tracking-widest text-sm">Need Inspiration?</h3>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {comparisonIdeas.map((idea, idx) => (
                  <button 
                    key={idx}
                    onClick={() => {
                        setP1({ ...initialInputState, text: idea.p1, mode: 'text' });
                        setP2({ ...initialInputState, text: idea.p2, mode: 'text' });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`
                      relative overflow-hidden p-6 rounded-[2rem] border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group
                      ${idea.theme === 'amber' ? 'bg-amber-50/50 border-amber-100 hover:bg-amber-50 hover:border-amber-200' : ''}
                      ${idea.theme === 'blue' ? 'bg-blue-50/50 border-blue-100 hover:bg-blue-50 hover:border-blue-200' : ''}
                      ${idea.theme === 'emerald' ? 'bg-emerald-50/50 border-emerald-100 hover:bg-emerald-50 hover:border-emerald-200' : ''}
                    `}
                  >
                     <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl group-hover:scale-110 transition-transform origin-left filter drop-shadow-sm">{idea.icon}</div>
                        <div className={`
                          p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity
                          ${idea.theme === 'amber' ? 'bg-amber-100 text-amber-600' : ''}
                          ${idea.theme === 'blue' ? 'bg-blue-100 text-blue-600' : ''}
                          ${idea.theme === 'emerald' ? 'bg-emerald-100 text-emerald-600' : ''}
                        `}>
                          <ArrowRight size={16} />
                        </div>
                     </div>
                     
                     <h4 className={`font-black text-xl mb-2 ${
                        idea.theme === 'amber' ? 'text-amber-900' : 
                        idea.theme === 'blue' ? 'text-blue-900' : 'text-emerald-900'
                     }`}>
                       {idea.title}
                     </h4>
                     
                     <p className={`text-sm mb-4 leading-relaxed font-medium ${
                        idea.theme === 'amber' ? 'text-amber-800/70' : 
                        idea.theme === 'blue' ? 'text-blue-800/70' : 'text-emerald-800/70'
                     }`}>
                       {idea.desc}
                     </p>
                     
                     <div className={`text-xs font-bold flex items-center gap-1 ${
                        idea.theme === 'amber' ? 'text-amber-700' : 
                        idea.theme === 'blue' ? 'text-blue-700' : 'text-emerald-700'
                     }`}>
                        <span className="truncate max-w-[100px]">{idea.p1}</span>
                        <span className="opacity-50">vs</span>
                        <span className="truncate max-w-[100px]">{idea.p2}</span>
                     </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Value Props / Why Compare */}
            <div className="grid md:grid-cols-3 gap-8">
               <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-100 hover:border-indigo-100 transition-colors">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500 mb-6">
                     <ShieldCheck size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-3 text-lg">Why Comparison Matters</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    <strong>Don't be fooled by similar packaging.</strong> We dig deep into ingredient lists to see which product uses cleaner, safer preservatives and fewer harsh chemicals, so you can pick the safest option.
                  </p>
               </div>

               <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-100 hover:border-amber-100 transition-colors">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-6">
                     <Zap size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-3 text-lg">Efficacy Check</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                     <strong>Are you paying for marketing or results?</strong> We highlight active ingredients to tell you which product actually contains the compounds that do what they claim.
                  </p>
               </div>

               <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-100 hover:border-emerald-100 transition-colors">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 mb-6">
                     <Microscope size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-3 text-lg">Scientific Verdict</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                     <strong>Fact-based decisions.</strong> Our AI cross-references toxicology data to declare a winner based on facts, giving you peace of mind that you've made the healthier choice.
                  </p>
               </div>
            </div>

          </div>
        )}

        {/* --- RESULTS SECTION --- */}
        {result && (
          <div className="animate-fade-in-up space-y-10 pb-20">
            
            {/* Winner Banner */}
            <div className={`
              rounded-[2.5rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl
              ${result.winner === 'product1' ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800' : 
                result.winner === 'product2' ? 'bg-gradient-to-br from-rose-600 via-rose-700 to-pink-800' : 
                'bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900'}
            `}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/20 to-transparent"></div>
                
                {/* Floating Elements */}
                <Crown className="absolute top-10 right-10 text-white/10 w-32 h-32 rotate-12" />
                <Sparkles className="absolute bottom-10 left-10 text-white/10 w-24 h-24 -rotate-12" />

                <div className="relative z-10 text-white">
                   <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-white/30 shadow-lg">
                      <Trophy size={14} className="text-yellow-300" /> 
                      {result.winner === 'tie' ? 'Draw' : 'Clear Winner'}
                   </div>
                   
                   <h2 className="text-4xl md:text-7xl font-black mb-6 leading-none tracking-tight drop-shadow-lg">
                     {result.winner === 'product1' ? result.product1Name : 
                      result.winner === 'product2' ? result.product2Name : 
                      "It's a Tie!"}
                   </h2>
                   
                   <div className="w-24 h-1 bg-white/30 mx-auto rounded-full mb-8"></div>

                   <p className="text-xl md:text-2xl font-medium text-white/90 max-w-4xl mx-auto leading-relaxed">
                     {result.recommendation}
                   </p>
                </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-200 overflow-hidden mb-12">
                {/* Table Header */}
                <div className="grid grid-cols-12 bg-gray-50 border-b border-gray-200 divide-x divide-gray-200">
                   <div className="col-span-5 p-4 md:p-6 text-center md:text-left">
                     <div className="flex flex-col md:flex-row items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-blue-500 shadow-sm ring-4 ring-blue-50 mx-auto md:mx-0"></div>
                        <span className="font-black text-gray-900 text-sm md:text-lg leading-tight">{result.product1Name}</span>
                     </div>
                   </div>
                   <div className="col-span-2 p-2 flex items-center justify-center bg-gray-100/50">
                      <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 shadow-sm">
                        <Scale size={14} />
                      </div>
                   </div>
                   <div className="col-span-5 p-4 md:p-6 text-center md:text-right">
                     <div className="flex flex-col md:flex-row-reverse items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-rose-500 shadow-sm ring-4 ring-rose-50 mx-auto md:mx-0"></div>
                        <span className="font-black text-gray-900 text-sm md:text-lg leading-tight">{result.product2Name}</span>
                     </div>
                   </div>
                </div>
                
                {/* Table Body */}
                <div className="divide-y divide-gray-100">
                   {result.comparisonPoints.map((point, idx) => {
                      const isP1Win = point.winner === 'product1';
                      const isP2Win = point.winner === 'product2';
                      
                      return (
                      <div key={idx} className="grid grid-cols-12 group hover:bg-gray-50/30 transition-colors min-h-[100px]">
                         
                         {/* Product 1 Cell */}
                         <div className={`col-span-5 p-4 md:p-6 flex flex-col justify-center relative ${isP1Win ? 'bg-blue-50/40' : ''}`}>
                            {isP1Win && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>}
                            <div className={`text-xs md:text-base leading-relaxed ${isP1Win ? 'font-bold text-gray-900' : 'text-gray-500'}`}>
                                {point.product1Value}
                            </div>
                            {isP1Win && (
                                <div className="mt-2 inline-flex items-center gap-1.5 text-[10px] md:text-xs font-bold text-blue-600 uppercase tracking-wider">
                                    <CheckCircle2 size={12} className="fill-blue-100" /> Advantage
                                </div>
                            )}
                         </div>
                         
                         {/* Feature Badge (Center) */}
                         <div className="col-span-2 flex items-center justify-center p-2 border-x border-gray-100/50 relative">
                            {/* Vertical line effect */}
                            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gray-100 hidden md:block z-0"></div>
                            
                            <span className="relative z-10 text-[9px] md:text-[10px] uppercase font-black tracking-widest text-gray-400 text-center bg-white border border-gray-100 px-2 py-1.5 rounded-lg shadow-sm w-full md:w-auto break-words">
                              {point.feature}
                            </span>
                         </div>

                         {/* Product 2 Cell */}
                         <div className={`col-span-5 p-4 md:p-6 flex flex-col justify-center text-right relative ${isP2Win ? 'bg-rose-50/40' : ''}`}>
                            {isP2Win && <div className="absolute right-0 top-0 bottom-0 w-1 bg-rose-500"></div>}
                            <div className={`text-xs md:text-base leading-relaxed ${isP2Win ? 'font-bold text-gray-900' : 'text-gray-500'}`}>
                                {point.product2Value}
                            </div>
                            {isP2Win && (
                                <div className="mt-2 inline-flex items-center justify-end gap-1.5 text-[10px] md:text-xs font-bold text-rose-600 uppercase tracking-wider">
                                    Advantage <CheckCircle2 size={12} className="fill-rose-100" />
                                </div>
                            )}
                         </div>
                      </div>
                   )})}
                </div>
            </div>

            {/* Detailed Reasoning */}
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-200 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5 text-gray-300">
                  <Scale size={120} />
               </div>
               <div className="relative z-10">
                 <h3 className="font-bold text-gray-900 text-xl mb-4 flex items-center gap-2">
                    <Sparkles className="text-purple-500" size={20} /> The Verdict Logic
                 </h3>
                 <div className="prose prose-lg text-gray-600 leading-relaxed max-w-none">
                    <p>{result.winnerReasoning}</p>
                 </div>
               </div>
            </div>

            {/* ACTION BUTTONS: BUY & RESET */}
            <div className="flex flex-col md:flex-row justify-center gap-4 pt-8">
               {/* Find it Online Button */}
               <a 
                 href={`https://www.google.com/search?q=buy+${encodeURIComponent(
                    result.winner === 'product1' ? result.product1Name : 
                    result.winner === 'product2' ? result.product2Name : 
                    `${result.product1Name} or ${result.product2Name}`
                 )}&tbm=shop`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-full shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-lg"
               >
                 <ShoppingBag size={20} /> 
                 Find it Online
               </a>

               <button 
                 onClick={() => {
                   setResult(null);
                   setP1(initialInputState);
                   setP2(initialInputState);
                   setChatContext(null, '');
                 }}
                 className="px-8 py-4 bg-white border border-gray-200 text-gray-900 font-bold rounded-full shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
               >
                 Start New Comparison
               </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

// --- Helper Component: Styled Input Card ---
const InputCard: React.FC<{
  label: string;
  state: ProductInputState;
  onModeChange: (mode: InputMode) => void;
  onTextChange: (text: string) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  theme: 'blue' | 'rose';
  isLocked: boolean;
}> = ({ label, state, onModeChange, onTextChange, onImageUpload, theme, isLocked }) => {
  
  const colors = {
    blue: {
      bg: 'bg-white',
      border: 'border-blue-100',
      activeBorder: 'border-blue-400',
      shadow: 'hover:shadow-blue-100',
      badge: 'bg-blue-50 text-blue-700 border-blue-100',
      tabActive: 'bg-blue-50 text-blue-700',
      ring: 'focus:ring-blue-500',
    },
    rose: {
      bg: 'bg-white',
      border: 'border-rose-100',
      activeBorder: 'border-rose-400',
      shadow: 'hover:shadow-rose-100',
      badge: 'bg-rose-50 text-rose-700 border-rose-100',
      tabActive: 'bg-rose-50 text-rose-700',
      ring: 'focus:ring-rose-500',
    }
  }[theme];

  return (
    <div className={`
      relative rounded-[2rem] p-6 md:p-8 border-2 shadow-xl shadow-gray-100/50 transition-all duration-300
      ${colors.bg} ${colors.border} ${colors.shadow} ${isLocked ? 'opacity-80 grayscale pointer-events-none scale-[0.98]' : 'hover:-translate-y-1'}
    `}>
       {/* Card Label */}
       <div className={`absolute -top-4 left-8 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border shadow-sm ${colors.badge}`}>
         {label}
       </div>
       
       {/* Mode Toggle */}
       <div className="flex bg-gray-50 p-1.5 rounded-xl mb-6 border border-gray-100 mt-2">
         <button 
           onClick={() => onModeChange('text')}
           className={`flex-1 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200 ${state.mode === 'text' ? `${colors.tabActive} shadow-sm` : 'text-gray-400 hover:text-gray-600'}`}
         >
           <Type size={16}/> Text Search
         </button>
         <button 
           onClick={() => onModeChange('image')}
           className={`flex-1 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200 ${state.mode === 'image' ? `${colors.tabActive} shadow-sm` : 'text-gray-400 hover:text-gray-600'}`}
         >
           <Upload size={16}/> Upload Photo
         </button>
       </div>

       {/* Input Area */}
       <div className="h-48 group">
         {state.mode === 'text' ? (
           <textarea
             value={state.text}
             onChange={(e) => onTextChange(e.target.value)}
             placeholder={`e.g. ${theme === 'blue' ? 'Cerave Moisturizer' : 'Cetaphil Cleanser'}...`}
             className={`w-full h-full p-4 rounded-xl border-2 border-gray-100 bg-gray-50 resize-none outline-none text-lg transition-all ${colors.ring} focus:ring-2 focus:bg-white focus:border-transparent`}
           />
         ) : (
           <div className={`relative w-full h-full border-2 border-dashed rounded-xl transition-all cursor-pointer overflow-hidden ${state.imagePreview ? 'border-transparent' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
              <input type="file" onChange={onImageUpload} accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"/>
              
              {state.imagePreview ? (
                <div className="w-full h-full relative">
                  <img src={state.imagePreview} alt="Preview" className="w-full h-full object-contain p-2" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); /* Needs parent reset logic ideally */ }}
                    className="absolute top-2 right-2 bg-white p-1.5 rounded-full text-gray-500 hover:text-red-500 shadow-md z-20 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <XCircle size={20} />
                  </button>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 transition-transform duration-300 group-hover:scale-105">
                  <div className={`p-4 rounded-full bg-gray-50 mb-3 ${theme === 'blue' ? 'text-blue-200' : 'text-rose-200'}`}>
                    <Upload size={32} />
                  </div>
                  <span className="text-sm font-bold text-gray-500">Drop image or click to browse</span>
                  <span className="text-xs mt-1 text-gray-400">Supports JPG, PNG</span>
                </div>
              )}
           </div>
         )}
       </div>
    </div>
  );
};

export default ComparePage;
