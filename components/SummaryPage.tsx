
import React from 'react';
import { 
  ShieldCheck, 
  Globe, 
  HeartPulse, 
  ScanBarcode, 
  Scale, 
  Search, 
  Microscope, 
  MessageCircle,
  Layout
} from 'lucide-react';

const SummaryPage: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-white py-12 px-4 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Overall Summary */}
        <section className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wide mb-6">
            <Layout size={14} /> Executive Overview
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Ingredino: The Summary</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Ingredino is an AI-powered transparency engine designed to bridge the gap between complex industrial chemistry and daily consumer choices. It acts as a <strong>personal toxicologist</strong> in your pocket, decoding confusing labels instantly to help you shop safer, smarter, and healthier.
          </p>
        </section>

        <hr className="border-gray-100" />

        {/* Core Features List */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Core Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600"><ScanBarcode size={20} /></div>
                <h3 className="font-bold text-gray-900">Instant Analyzer</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Uses computer vision to read physical labels. It identifies ingredients, flags toxins, and calculates a deterministic 0-100 safety score based on scientific data.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><Scale size={20} /></div>
                <h3 className="font-bold text-gray-900">Smart Comparison</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Evaluates two products side-by-side. It analyzes ingredient quality, efficacy, and toxic load to scientifically declare which product is the better choice.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-600"><Microscope size={20} /></div>
                <h3 className="font-bold text-gray-900">Ingredient Detective</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                A dictionary for chemical names. It explains what an ingredient is, why it's used, and if it is safe for specific contexts (e.g., in food vs. skincare).
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Search size={20} /></div>
                <h3 className="font-bold text-gray-900">Deep Search</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Connects to the live web to find hidden risks not listed on the label, such as active FDA recalls, class-action lawsuits, or recent contamination news.
              </p>
            </div>
             
             <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 md:col-span-2 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-slate-100 p-2 rounded-lg text-slate-600"><MessageCircle size={20} /></div>
                <h3 className="font-bold text-gray-900">Contextual AI Assistant</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                An integrated chatbot that understands the context of your current scan. You can ask specific questions like "Is this safe for my baby?" and get answers based on the product data.
              </p>
            </div>
          </div>
        </section>

        {/* Real World Impact */}
        <section className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-overlay filter blur-[80px] opacity-10"></div>

          <div className="flex items-center gap-3 mb-8 justify-center relative z-10">
            <Globe className="text-blue-400" />
            <h2 className="text-2xl font-bold">Real-World Impact</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left relative z-10">
            <div>
              <div className="mb-4 inline-block p-3 bg-white/10 rounded-full text-emerald-400 backdrop-blur-sm"><ShieldCheck size={24} /></div>
              <h3 className="font-bold text-lg mb-2">Democratized Safety</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We make expert-level toxicology accessible to everyone for free. This removes the "knowledge barrier" that brands rely on to sell inferior products.
              </p>
            </div>
            
            <div>
              <div className="mb-4 inline-block p-3 bg-white/10 rounded-full text-rose-400 backdrop-blur-sm"><HeartPulse size={24} /></div>
              <h3 className="font-bold text-lg mb-2">Preventative Health</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                By helping users identify endocrine disruptors and carcinogens daily, we contribute to reducing the long-term risk of chronic illnesses and allergies.
              </p>
            </div>

            <div>
               <div className="mb-4 inline-block p-3 bg-white/10 rounded-full text-amber-400 backdrop-blur-sm"><Scale size={24} /></div>
              <h3 className="font-bold text-lg mb-2">Market Accountability</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Widespread use of tools like this forces manufacturers to be honest. When greenwashing no longer works, brands must actually improve their formulas.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default SummaryPage;
