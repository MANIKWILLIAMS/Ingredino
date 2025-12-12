
import React from 'react';
import { ScanBarcode, AlertCircle, Search, Zap, HeartPulse, ShieldCheck } from 'lucide-react';

const FeaturesPage: React.FC = () => {
  return (
    <section className="py-16 bg-white animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-emerald-600 tracking-wide uppercase mb-2">Capabilities</h2>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Everything you need to shop smarter</h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            Ingredino combines computer vision with large language models to give you a complete breakdown of any product instantly—from snacks to skincare.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<ScanBarcode className="w-8 h-8 text-white" />}
            color="bg-emerald-500"
            title="Instant Label Analysis"
            description="Our AI reads complex ingredient lists in milliseconds, identifying additives, chemicals, and active ingredients."
          />
          <FeatureCard 
            icon={<AlertCircle className="w-8 h-8 text-white" />}
            color="bg-rose-500"
            title="Irritant & Allergen Detection"
            description="Automatically flags potential allergens, skin irritants, and comedogenic ingredients based on safety guidelines."
          />
          <FeatureCard 
            icon={<Search className="w-8 h-8 text-white" />}
            color="bg-blue-500"
            title="Real-Time Web Search"
            description="Grounds analysis with the latest news, recalls, and scientific consensus using Google Search."
          />
          <FeatureCard 
            icon={<Zap className="w-8 h-8 text-white" />}
            color="bg-amber-500"
            title="Lightning Fast"
            description="Get results in seconds. Powered by Gemini Flash for low-latency responses."
          />
          <FeatureCard 
            icon={<HeartPulse className="w-8 h-8 text-white" />}
            color="bg-purple-500"
            title="Safety Scoring"
            description="Simple 0-100 scoring system to help you make quick decisions about product toxicity and quality."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-8 h-8 text-white" />}
            color="bg-indigo-500"
            title="Chemical Awareness"
            description="Detailed breakdown of parabens, sulfates, E-numbers and their purposes in your daily products."
          />
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon, color, title, description }: { icon: React.ReactNode, color: string, title: string, description: string }) => (
  <div className="bg-gray-50 rounded-2xl p-8 transition-all duration-300 hover:bg-white hover:shadow-xl hover:-translate-y-1 border border-gray-100 group">
    <div className={`${color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

export default FeaturesPage;
