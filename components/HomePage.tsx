
import React from 'react';
import { ScanLine, ShieldCheck, Zap, Search, ArrowRight } from 'lucide-react';

interface HomePageProps {
  onNavigate: (view: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto mb-24">
          
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-8 leading-tight animate-fade-in-up [animation-delay:100ms]">
            Decode labels. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Shop confidently.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            In a world filled with confusing labels and hidden additives, Ingredino is your personal safety expert. Whether you're avoiding allergens, harsh chemicals, or just want to eat cleaner, we instantly decode complex ingredient lists into clear, actionable insights—so you can shop with total confidence and protect your health.
          </p>

          <div className="flex justify-center animate-fade-in-up [animation-delay:300ms]">
             <button 
               onClick={() => onNavigate('analyzer')}
               className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
             >
               Start Analyzing <ArrowRight size={20} />
             </button>
          </div>
        </div>

        {/* Feature Teasers */}
        <div className="grid md:grid-cols-3 gap-6 animate-fade-in-up [animation-delay:500ms]">
           <div 
             onClick={() => onNavigate('analyzer')}
             className="cursor-pointer bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-gray-100 hover:border-emerald-100 hover:shadow-lg hover:-translate-y-1 transition-all group"
           >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                 <ScanLine className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Instant Scan</h3>
              <p className="text-gray-500 leading-relaxed">
                 Advanced OCR reads complex ingredient lists in milliseconds, no typing required.
              </p>
           </div>

           <div 
             onClick={() => onNavigate('product-search')}
             className="cursor-pointer bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-gray-100 hover:border-blue-100 hover:shadow-lg hover:-translate-y-1 transition-all group"
           >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                 <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Deep Research</h3>
              <p className="text-gray-500 leading-relaxed">
                 Cross-references ingredients with global safety databases and scientific studies.
              </p>
           </div>

           <div 
             onClick={() => onNavigate('check')}
             className="cursor-pointer bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-gray-100 hover:border-rose-100 hover:shadow-lg hover:-translate-y-1 transition-all group"
           >
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                 <ShieldCheck className="w-6 h-6 text-rose-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Safety First</h3>
              <p className="text-gray-500 leading-relaxed">
                 Clear highlighting of hazardous chemicals, allergens, and banned substances.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
