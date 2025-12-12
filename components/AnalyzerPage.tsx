
import React, { useState } from 'react';
import ImageUploader from './ImageUploader';
import AnalysisDashboard from './AnalysisDashboard';
import { analyzeProductImage, fileToGenerativePart } from '../services/geminiService';
import { ProductAnalysis, AppState } from '../types';
import { useChat } from './ChatContext';
import { 
  AlertCircle, 
  Zap, 
  ScanLine, 
  ShieldCheck, 
  CheckCircle2, 
  Lightbulb,
  Eye,
  Beaker,
  Ban,
  Camera,
  Cpu,
  FileText,
  HelpCircle
} from 'lucide-react';

const AnalyzerPage: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [analysisData, setAnalysisData] = useState<ProductAnalysis | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { setChatContext } = useChat();

  const handleImageSelected = async (file: File) => {
    try {
      setAppState(AppState.ANALYZING_IMAGE);
      setErrorMsg(null);
      
      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);

      // Convert to base64
      const base64Data = await fileToGenerativePart(file);
      
      // Call Gemini
      const result = await analyzeProductImage(base64Data, file.type);
      
      setAnalysisData(result);
      setAppState(AppState.ANALYSIS_COMPLETE);
      
      // Update global chat context
      setChatContext(result, "Product Analysis");

    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMsg("Failed to analyze image. Please ensure the product label is clearly visible and try again.");
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setAnalysisData(null);
    setImagePreview(null);
    setErrorMsg(null);
    setChatContext(null, '');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in relative">
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Area - Only visible when not viewing results */}
        {appState !== AppState.ANALYSIS_COMPLETE && (
          <div className="text-center mb-10 animate-fade-in-up">
            
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              Analyze any label.
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
              Detect hidden toxins, allergens, and misleading claims in seconds.
            </p>

            {/* How It Works Steps */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8 text-left">
               <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                  <div className="bg-blue-50 text-blue-600 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold">1</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2"><Camera size={16}/> Snap Photo</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">Take a clear picture of the ingredient label on the back of the product.</p>
                  </div>
               </div>
               <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                  <div className="bg-purple-50 text-purple-600 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold">2</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2"><Cpu size={16}/> AI Scan</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">Gemini Vision extracts text and identifies chemical compounds instantly.</p>
                  </div>
               </div>
               <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                  <div className="bg-emerald-50 text-emerald-600 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold">3</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2"><FileText size={16}/> Get Results</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">Receive a detailed safety score, allergen alerts, and health insights.</p>
                  </div>
               </div>
            </div>

          </div>
        )}

        {/* Error Message */}
        {appState === AppState.ERROR && (
           <div className="max-w-xl mx-auto mb-8 p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl flex items-center justify-between shadow-sm animate-fade-in-up">
             <div className="flex items-center gap-3">
               <AlertCircle size={20} />
               <span>{errorMsg}</span>
             </div>
             <button onClick={handleReset} className="text-sm font-bold bg-white px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 transition-colors">Try Again</button>
           </div>
        )}

        {/* Main Content Area */}
        {appState === AppState.IDLE || appState === AppState.ANALYZING_IMAGE || appState === AppState.ERROR ? (
          <div className="max-w-4xl mx-auto animate-fade-in-up [animation-delay:200ms]">
            
            {/* Uploader Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-[2rem] shadow-xl shadow-gray-200/50 p-4 sm:p-8 border border-gray-100 mb-12">
               <ImageUploader 
                 onImageSelected={handleImageSelected} 
                 isAnalyzing={appState === AppState.ANALYZING_IMAGE} 
               />
            </div>

            {/* Extra Informational Content (Only on IDLE) */}
            {appState === AppState.IDLE && (
              <div className="space-y-8 animate-fade-in-up [animation-delay:300ms]">
                
                {/* Why This Matters Section */}
                <div className="bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-8 rounded-[2rem] border border-blue-100 shadow-sm text-center md:text-left">
                   <div className="flex flex-col md:flex-row items-center gap-6">
                      <div className="bg-white p-4 rounded-full shadow-md text-indigo-600 flex-shrink-0">
                         <HelpCircle size={32} />
                      </div>
                      <div>
                         <h3 className="text-xl font-bold text-gray-900 mb-2">Why scan your products?</h3>
                         <p className="text-gray-600 leading-relaxed">
                           Marketing on the front of the bottle often contradicts the science on the back. "Natural" products can still contain hidden allergens, harsh sulfates, and endocrine disruptors. 
                           <br/><br/>
                           <strong>This tool is essential because</strong> it cuts through the marketing hype. By scanning the raw ingredient list, you identify exactly what you are putting on your body, allowing you to avoid specific chemicals that may trigger reactions or long-term health issues.
                         </p>
                      </div>
                   </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* High Priority Targets */}
                  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                      <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2 text-lg">
                          <Eye className="text-emerald-500" size={20} /> High-Priority Targets
                      </h3>
                      <div className="space-y-4">
                          <div className="flex items-start gap-4 p-3 rounded-2xl bg-rose-50/50 border border-rose-50/50">
                              <div className="w-10 h-10 rounded-full bg-rose-100 flex-shrink-0 flex items-center justify-center text-rose-600 shadow-sm">
                                  <Beaker size={20} />
                              </div>
                              <div>
                                  <h4 className="font-bold text-gray-800 text-sm">Endocrine Disruptors</h4>
                                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                                      Parabens, Phthalates, and synthetic fragrances that mess with hormones.
                                  </p>
                              </div>
                          </div>
                          <div className="flex items-start gap-4 p-3 rounded-2xl bg-amber-50/50 border border-amber-50/50">
                              <div className="w-10 h-10 rounded-full bg-amber-100 flex-shrink-0 flex items-center justify-center text-amber-600 shadow-sm">
                                  <Ban size={20} />
                              </div>
                              <div>
                                  <h4 className="font-bold text-gray-800 text-sm">Banned Substances</h4>
                                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                                      Additives prohibited in the EU or Japan but hidden in local products.
                                  </p>
                              </div>
                          </div>
                          <div className="flex items-start gap-4 p-3 rounded-2xl bg-blue-50/50 border border-blue-50/50">
                              <div className="w-10 h-10 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 shadow-sm">
                                  <ScanLine size={20} />
                              </div>
                              <div>
                                  <h4 className="font-bold text-gray-800 text-sm">Sneaky Aliases</h4>
                                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                                      Detects 100+ names for sugar, MSG, and hidden gluten sources.
                                  </p>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Pro Tip & Features */}
                  <div className="space-y-6">
                      
                      {/* What You Get */}
                      <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
                           <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2 text-lg">
                              <ShieldCheck className="text-indigo-600" size={20} /> Instant Clarity
                          </h3>
                          <p className="text-sm text-indigo-800 mb-4 leading-relaxed">
                            Stop guessing. This analysis gives you the power to make informed decisions immediately.
                          </p>
                          <ul className="space-y-3">
                              <li className="flex items-start gap-3 text-sm text-indigo-800">
                                  <CheckCircle2 size={18} className="mt-0.5 text-indigo-600 flex-shrink-0" />
                                  <span><strong>Safety Score (0-100)</strong> based on scientific toxicity data.</span>
                              </li>
                               <li className="flex items-start gap-3 text-sm text-indigo-800">
                                  <CheckCircle2 size={18} className="mt-0.5 text-indigo-600 flex-shrink-0" />
                                  <span><strong>Allergen Alerts</strong> for common sensitivities like gluten or nuts.</span>
                              </li>
                               <li className="flex items-start gap-3 text-sm text-indigo-800">
                                  <CheckCircle2 size={18} className="mt-0.5 text-indigo-600 flex-shrink-0" />
                                  <span><strong>Regulatory Checks</strong> against EU Banned lists & FDA warnings.</span>
                              </li>
                          </ul>
                      </div>

                      {/* Pro Tip */}
                      <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex gap-4 items-start">
                          <div className="bg-amber-100 p-2 rounded-full text-amber-600 flex-shrink-0">
                            <Lightbulb size={18} />
                          </div>
                          <div>
                               <h4 className="font-bold text-amber-900 text-sm mb-1">Pro Tip</h4>
                               <p className="text-xs text-amber-800 leading-relaxed font-medium">
                                  Ensure the ingredient list is in focus and well-lit. Avoid flash glare on shiny packaging for the best accuracy.
                               </p>
                          </div>
                      </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="animate-fade-in">
            {analysisData && imagePreview && (
              <AnalysisDashboard 
                data={analysisData} 
                imagePreview={imagePreview}
                onReset={handleReset}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyzerPage;
