
import React from 'react';
import { 
  Scan, 
  BrainCircuit, 
  Globe, 
  ShieldCheck, 
  Database, 
  Eye, 
  Fingerprint 
} from 'lucide-react';

const OverviewPage: React.FC = () => {
  return (
    <div className="animate-fade-in pb-16">
      
      {/* Hero Header */}
      <section className="bg-gray-50 pt-20 pb-24 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-sm font-bold text-emerald-600 tracking-wide uppercase mb-4">Project Overview</h2>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
            Bridging the gap between <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">complex chemistry</span> and <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">consumer safety.</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Ingredino is an AI-powered transparency engine designed to decode the fine print on everyday products. We use advanced computer vision and large language models to turn confusing labels into actionable health insights.
          </p>
        </div>
      </section>

      {/* The Mission Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
           <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">The Problem with Labels</h3>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  Modern product labels are designed to be legally compliant, not user-friendly. Manufacturers use scientific names like <em>"Tocopherol"</em> (Vitamin E) alongside harsh chemicals like <em>"Methylisothiazolinone"</em> without distinction.
                </p>
                <p>
                  For the average consumer, identifying allergens, endocrine disruptors, or environmentally harmful additives in a split second at the grocery store is impossible.
                </p>
              </div>
           </div>
           <div className="bg-emerald-50 rounded-[2.5rem] p-10 border border-emerald-100">
              <h4 className="font-bold text-emerald-900 text-xl mb-4">Our Mission</h4>
              <p className="text-emerald-800 leading-relaxed font-medium mb-6">
                 To empower every consumer with the ability to instantly understand what they are putting on their skin and in their body, regardless of their scientific background.
              </p>
              <div className="flex items-center gap-4">
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-emerald-${i*200+200}`}></div>
                    ))}
                 </div>
                 <span className="text-sm font-bold text-emerald-700">Trusted by thousands of label-readers</span>
              </div>
           </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-gray-900 text-white py-24 rounded-[3rem] mx-4 md:mx-8">
         <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl font-bold mb-4">Powered by Gemini 3.0</h2>
               <p className="text-gray-400 text-lg">
                 We leverage the latest multimodal capabilities from Google's Gemini models to achieve unprecedented accuracy in text recognition and chemical analysis.
               </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               <TechCard 
                 icon={<Eye className="w-8 h-8 text-emerald-400" />}
                 title="Computer Vision"
                 desc="Uses Gemini Pro Vision to perform OCR (Optical Character Recognition) on curved, shiny, or wrinkled packaging with near-perfect accuracy."
               />
               <TechCard 
                 icon={<BrainCircuit className="w-8 h-8 text-blue-400" />}
                 title="Toxicology Engine"
                 desc="Our LLM is prompted with strict toxicology guidelines to detect known carcinogens, allergens, and hormonal disruptors."
               />
               <TechCard 
                 icon={<Globe className="w-8 h-8 text-purple-400" />}
                 title="Search Grounding"
                 desc="Integrates real-time Google Search to cross-reference products with active recall databases and recent news controversies."
               />
            </div>
         </div>
      </section>

      {/* Detailed Capabilities */}
      <section className="max-w-7xl mx-auto px-4 py-24">
         <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Comprehensive Analysis</h2>
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DetailCard 
               icon={<Fingerprint />}
               title="Ingredient ID"
               content="Identifies aliases for sugar (dextrose, maltose) and hidden palm oil derivatives."
            />
            <DetailCard 
               icon={<ShieldCheck />}
               title="Regulatory Check"
               content="Checks against EU Commission, FDA, and Health Canada banned substance lists."
            />
            <DetailCard 
               icon={<Database />}
               title="Safety Scoring"
               content="Calculates a 0-100 score based on the ratio of beneficial nutrients to hazardous additives."
            />
            <DetailCard 
               icon={<Scan />}
               title="Context Awareness"
               content="Understands that 'Alcohol' is bad in a moisturizer but standard in a hand sanitizer."
            />
         </div>
      </section>

    </div>
  );
};

const TechCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-gray-800/50 p-8 rounded-3xl border border-gray-700 hover:bg-gray-800 transition-colors">
     <div className="mb-6">{icon}</div>
     <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
     <p className="text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

const DetailCard = ({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) => (
  <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
     <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-900 mb-4">
        {icon}
     </div>
     <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
     <p className="text-sm text-gray-500 leading-relaxed">{content}</p>
  </div>
);

export default OverviewPage;
