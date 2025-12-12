
import React, { useState } from 'react';
import { 
  FileText, 
  Cpu, 
  Globe, 
  Server, 
  Download,
  Search,
  MessageCircle,
  Scale,
  ScanBarcode,
  Lock,
  Network,
  AlertTriangle,
  Microscope,
  Code2,
  Sparkles,
  GitBranch,
  Zap,
  Layout,
  Home,
  HeartPulse,
  Loader2
} from 'lucide-react';

const DetailedReportPage: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    const element = document.getElementById('report-content');
    
    try {
      // @ts-ignore
      if (typeof window.html2pdf !== 'undefined') {
        const opt = {
          margin: [0.4, 0.4, 0.4, 0.4], // Inches
          filename: 'Ingredino-Technical-Report.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { 
            scale: 2, 
            useCORS: true, 
            scrollY: 0,
            windowWidth: 1024, // Force desktop width for layout consistency
            onclone: (clonedDoc: Document) => {
               // TRANSFORM THE CLONE FOR PDF GENERATION
               // This ensures the PDF looks like a white paper (Text PDF) rather than a dark website screenshot.
               const content = clonedDoc.getElementById('report-content');
               if (content) {
                  // 1. Force white background
                  content.style.backgroundColor = '#ffffff';
                  content.style.color = '#111827'; // gray-900

                  // 2. Fix the Header (Remove bg-slate-900)
                  const headers = content.getElementsByClassName('bg-slate-900');
                  Array.from(headers).forEach((h: any) => {
                      h.classList.remove('bg-slate-900', 'text-white');
                      h.classList.add('bg-white', 'text-black', 'border-b-2', 'border-black');
                  });

                  // 3. Fix Text Colors (Invert light text to dark)
                  const lightText = content.querySelectorAll('.text-slate-300, .text-slate-400, .text-slate-500, .text-gray-400, .text-gray-500');
                  lightText.forEach((el: any) => {
                      el.classList.remove('text-slate-300', 'text-slate-400', 'text-slate-500', 'text-gray-400', 'text-gray-500');
                      el.classList.add('text-gray-800');
                  });
                  
                  // 4. Remove 'prose-invert' which makes text white
                  const prose = content.querySelectorAll('.prose-invert');
                  prose.forEach((el: any) => el.classList.remove('prose-invert'));

                  // 5. Hide the download button in the PDF itself
                  const btn = clonedDoc.getElementById('download-btn');
                  if (btn) btn.style.display = 'none';
                  
                  // 6. Fix Gradient Text
                  const gradients = content.querySelectorAll('.text-transparent');
                  gradients.forEach((el: any) => {
                     el.classList.remove('text-transparent', 'bg-clip-text');
                     el.style.color = '#059669'; // Emerald 600
                  });
               }
            }
          },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
          pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };
        
        // @ts-ignore
        await window.html2pdf().from(element).set(opt).save();
      } else {
        // Fallback to browser print if library missing
        window.print();
      }
    } catch (error) {
      console.error("PDF generation failed", error);
      alert("Opening print dialog instead.");
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div id="report-content" className="min-h-screen bg-white text-gray-900 font-sans pb-24 animate-fade-in print:bg-white">
      
      {/* --- REPORT HEADER --- */}
      <div className="bg-slate-900 text-white py-24 px-4 print:py-10 print:bg-white print:text-black print:border-b-2 print:border-black">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-emerald-500 p-2.5 rounded-xl print:hidden shadow-lg shadow-emerald-500/20">
              <FileText size={24} className="text-white" />
            </div>
            <span className="text-emerald-400 font-bold uppercase tracking-[0.2em] text-sm print:text-black">Technical Whitepaper & Product Specification</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1]">
            Ingredino: <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 print:text-black">The AI Transparency Engine</span>
          </h1>
          
          <div className="prose prose-xl prose-invert max-w-4xl leading-relaxed text-slate-300 print:text-gray-600 print:prose">
            <p>
              Ingredino represents a paradigm shift in consumer health technology. It is not merely a barcode scanner; it is a <strong>deterministic AI toxicologist</strong> designed to bridge the massive information gap between complex industrial chemistry and daily consumer decision-making. 
            </p>
            <p>
              By leveraging the multimodal capabilities of <strong>Google&apos;s Gemini 3.0 Pro</strong> and the low-latency reasoning of <strong>Gemini 2.5 Flash</strong>, Ingredino translates obfuscated ingredient lists—often hidden behind microscopic text and scientific aliases—into actionable, specialized health insights. This document outlines the technical architecture, model selection strategy, and granular feature specifications that make this platform a robust tool for health-conscious individuals, parents, and those with chronic sensitivities.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-slate-700/50 font-mono text-xs text-slate-400 uppercase tracking-widest print:text-gray-500 print:border-gray-200">
            <div>
              <span className="block text-slate-500 mb-1">Architecture</span>
              React 18 / TypeScript
            </div>
            <div>
              <span className="block text-slate-500 mb-1">Vision Engine</span>
              Gemini 3.0 Pro Preview
            </div>
            <div>
              <span className="block text-slate-500 mb-1">Reasoning Engine</span>
              Gemini 2.5 Flash
            </div>
            <div>
              <span className="block text-slate-500 mb-1">Grounding</span>
              Google Search Tools
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-10 print:mt-10">
        
        {/* --- 1. PROBLEM STATEMENT --- */}
        <section className="bg-white rounded-3xl p-10 md:p-14 shadow-xl shadow-slate-200/50 border border-slate-100 mb-20 print:shadow-none print:border-none print:p-0">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-5xl font-black text-slate-200">01</span>
            <h2 className="text-3xl font-bold text-gray-900">The Information Asymmetry</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="prose prose-lg text-slate-600">
              <h3 className="text-xl font-bold text-gray-900 mb-4">The Complexity of Consumption</h3>
              <p>
                The modern consumer marketplace is defined by a critical failure in transparency. While food and cosmetic packaging is meticulously engineered to drive conversion through psychological triggers (color theory, bold claims like &quot;Natural&quot; or &quot;Dermatologist Tested&quot;), the actual safety data—the ingredient list—is legally mandated to be present but effectively designed to be ignored.
              </p>
              <p>
                Manufacturers utilize complex chemical nomenclature (e.g., listing Vitamin E as &quot;Tocopherol,&quot; soap as &quot;Sodium Tallowate,&quot; or hidden formaldehyde releasers like &quot;DMDM Hydantoin&quot;) which effectively obfuscates the contents of a product from the average user. A single product may contain over 50 distinct chemical compounds, many of which have varying safety profiles depending on their concentration and application method.
              </p>
              <p>
                Furthermore, the sheer volume of new chemical compounds introduced annually outpaces the average consumer&apos;s ability to stay informed about toxicology. Regulatory bodies like the FDA, EFSA, and others often have conflicting stances on ingredients, leaving the consumer in a state of confusion and &quot;analysis paralysis.&quot;
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
               <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <AlertTriangle className="text-rose-500" /> Critical Pain Points
               </h4>
               <ul className="space-y-6">
                 <li className="flex gap-4">
                   <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 font-bold text-sm">1</div>
                   <div className="text-sm text-slate-600 leading-relaxed">
                     <strong className="text-gray-900 block mb-1">Cognitive Overload & Label Fatigue</strong>
                     Consumers spend less than 3 seconds scanning a product. Deciphering a 40-item ingredient list in a busy grocery aisle is cognitively impossible. Ingredino automates this expertise instantly.
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 font-bold text-sm">2</div>
                   <div className="text-sm text-slate-600 leading-relaxed">
                     <strong className="text-gray-900 block mb-1">Regulatory Gaps & Inconsistencies</strong>
                     Ingredients banned in the EU or Japan are often legal in the US market. Without specialized knowledge, a user cannot know that their &quot;local&quot; product contains additives considered unsafe globally.
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 font-bold text-sm">3</div>
                   <div className="text-sm text-slate-600 leading-relaxed">
                     <strong className="text-gray-900 block mb-1">Greenwashing & Marketing Deception</strong>
                     Brands often use terms like &quot;Eco-friendly&quot; or &quot;Clean&quot; while containing microplastics or non-biodegradable polymers. Ingredino ignores the marketing and audits the raw chemical data.
                   </div>
                 </li>
               </ul>
            </div>
          </div>
        </section>

        {/* --- 2. AI ARCHITECTURE & MODEL SELECTION --- */}
        <section className="mb-20 print:break-inside-avoid">
          <div className="flex items-center gap-4 mb-10 border-b border-gray-200 pb-6">
            <span className="text-5xl font-black text-slate-200">02</span>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Google AI Feature Matrix</h2>
              <p className="text-sm text-slate-500 mt-1">Detailed justification for model selection and SDK implementation</p>
            </div>
          </div>

          <div className="prose prose-lg text-slate-600 mb-12 max-w-none">
            <p>
              Ingredino is built entirely on the <code>@google/genai</code> SDK, utilizing a <strong>hybrid-model architecture</strong>. We do not use a &quot;one size fits all&quot; approach. Instead, we route specific tasks to the model best suited for that cognitive load—balancing visual reasoning depth against latency requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             {/* Gemini 3.0 Pro */}
             <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl"><Cpu size={28}/></div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-xl">Gemini 3.0 Pro Preview</h3>
                      <span className="text-xs font-mono text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Vision & Complex Reasoning</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Why this model?</strong> The Analyzer Page requires more than simple OCR. Product bottles are often curved, reflective, or crinkled. Standard OCR engines fail here. Gemini 3.0 Pro possesses superior <strong>spatial reasoning</strong> capabilities, allowing it to &quot;read&quot; text on 3D surfaces and distinguish between marketing copy (&quot;Made with Love&quot;) and the regulatory ingredient deck.
                   </p>
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Implementation:</strong> We stream raw Base64 image bytes via the <code>inlineData</code> parameter. We enforce a high token limit to ensure the model can list 50+ ingredients without truncation.
                   </p>
                </div>
             </div>

             {/* Gemini 2.5 Flash */}
             <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl"><Zap size={28}/></div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-xl">Gemini 2.5 Flash</h3>
                      <span className="text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Latency & Chat</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Why this model?</strong> For interactive features like the Chat Assistant, Ingredient Check, and Search, speed is the priority. Users expect &quot;instant&quot; feedback (&lt; 2 seconds). Gemini 2.5 Flash offers the best trade-off between intelligence and latency.
                   </p>
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Implementation:</strong> This model powers the RAG (Retrieval Augmented Generation) chat interface and the rapid-fire single ingredient lookups, where deep visual reasoning is not required.
                   </p>
                </div>
             </div>

             {/* Search Grounding */}
             <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Globe size={28}/></div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-xl">Search Grounding (Tools)</h3>
                      <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">Real-Time Data</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Why this feature?</strong> LLMs have a training cutoff. Safety data changes daily—a product recalled yesterday would not be known to a pre-trained model. We use the <code>googleSearch</code> tool to ground the AI&apos;s responses in live web data.
                   </p>
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Implementation:</strong> In the Product Search page, the model is mandated to query FDA databases and news outlets for keywords like &quot;Recall,&quot; &quot;Lawsuit,&quot; and &quot;Contamination&quot; to ensure safety verdicts are current.
                   </p>
                </div>
             </div>

             {/* JSON Mode */}
             <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><Code2 size={28}/></div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-xl">JSON Mode (Schema)</h3>
                      <span className="text-xs font-mono text-purple-600 bg-purple-50 px-2 py-1 rounded">Structured Output</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Why this feature?</strong> To render rich UI components like progress bars, color-coded badges, and interactive lists, we cannot rely on unstructured text. We need guaranteed data structures.
                   </p>
                   <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>Implementation:</strong> We utilize the <code>responseMimeType: &quot;application/json&quot;</code> configuration along with a strict TypeScript interface schema. This forces the LLM to output machine-readable code, preventing parsing errors in the frontend application.
                   </p>
                </div>
             </div>
          </div>
        </section>

        {/* --- 3. DETAILED PAGE BREAKDOWN --- */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10 border-b border-gray-200 pb-6">
            <span className="text-5xl font-black text-slate-200">03</span>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Application Specification</h2>
              <p className="text-sm text-slate-500 mt-1">Granular breakdown of every page following the Navigation Order</p>
            </div>
          </div>

          <div className="space-y-24">
            
            {/* 3.1 Home Page */}
            <div className="flex flex-col lg:flex-row gap-12 items-start print:break-inside-avoid">
               <div className="lg:w-1/2">
                  <div className="inline-flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs mb-4">
                     <Home size={16} /> Central Hub
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-6">Home Page</h3>
                  <div className="prose text-slate-600 leading-relaxed mb-6">
                     <p>
                        The <strong>Home Page</strong> serves as the central command hub and entry point for the Ingredino ecosystem. It is designed to immediately establish trust and guide the user towards the specific tool they need for their current context—whether they are in a grocery aisle needing a quick scan or at home researching a specific chemical.
                     </p>
                     <p>
                        Visually, it employs a clean, high-impact design with animated background elements to suggest a modern, AI-driven experience without overwhelming the user. The primary call-to-action directs users to the Analyzer, identifying it as the core value proposition. Secondary pathways ("Deep Research", "Safety First") allow power users to navigate directly to specialized tools like Product Search or Ingredient Check. This routing logic minimizes click depth, ensuring users can access safety data in under two interactions.
                     </p>
                  </div>
               </div>
               <div className="lg:w-1/2 bg-slate-50 rounded-3xl p-8 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Layout size={18} /> Navigation Strategy
                  </h4>
                  <ul className="space-y-4">
                     <li className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-sm text-gray-600">
                        <strong>Hero Section:</strong> Focuses on the "Analyze" action, addressing the primary user intent immediately.
                     </li>
                     <li className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-sm text-gray-600">
                        <strong>Feature Discovery:</strong> Three distinct cards highlight the different modalities (Scan, Search, Check) to educate new users on the platform's capabilities.
                     </li>
                  </ul>
               </div>
            </div>

            <hr className="border-slate-100" />

            {/* 3.2 Analyzer Page */}
            <div className="flex flex-col lg:flex-row-reverse gap-12 items-start print:break-inside-avoid">
               <div className="lg:w-1/2">
                  <div className="inline-flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-widest text-xs mb-4">
                     <ScanBarcode size={16} /> The Core Engine
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-6">Analyzer Page</h3>
                  <div className="prose text-slate-600 leading-relaxed mb-6">
                     <p>
                        The <strong>Analyzer Page</strong> is the primary interface of the application, designed to address the user pain point of &quot;Label Fatigue.&quot; Users are often confronted with illegible, tiny text on the back of bottles. This page provides a &quot;One-Shot&quot; analysis solution where a single photo results in a comprehensive safety dossier.
                     </p>
                     <p>
                        Upon uploading an image, the system initiates a client-side compression routine to optimize the image for API transmission. The Base64 data is then sent to <strong>Gemini 3.0 Pro</strong>. The prompt architecture here is critical: it explicitly instructs the model to ignore marketing fluff and focus solely on the &quot;Ingredient Deck.&quot;
                     </p>
                     <p>
                        The AI performs three simultaneous tasks: <strong>Transcription</strong> (OCR), <strong>Categorization</strong> (mapping chemical names to common functions like &quot;Preservative&quot; or &quot;Surfactant&quot;), and <strong>Safety Evaluation</strong> (cross-referencing against internal toxicology knowledge). The result is a deterministic 0-100 Safety Score, calculated by deducting points for every hazardous ingredient detected.
                     </p>
                  </div>
               </div>
               <div className="lg:w-1/2 bg-slate-50 rounded-3xl p-8 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Sparkles size={18} /> UI/UX Considerations
                  </h4>
                  <ul className="space-y-4">
                     <li className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-sm text-gray-600">
                        <strong>Visual Feedback:</strong> We use a drag-and-drop zone with immediate preview to reassure the user that the correct image is being processed.
                     </li>
                     <li className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-sm text-gray-600">
                        <strong>Color Coding:</strong> The output ingredients are automatically sorted. Red badges indicate &quot;Hazardous,&quot; Amber for &quot;Caution,&quot; and Green for &quot;Safe,&quot; allowing users to visually skim the risk profile in seconds.
                     </li>
                  </ul>
               </div>
            </div>

            <hr className="border-slate-100" />

            {/* 3.3 Compare Page */}
            <div className="grid md:grid-cols-2 gap-12 print:break-inside-avoid">
               <div>
                  <div className="inline-flex items-center gap-2 text-purple-600 font-bold uppercase tracking-widest text-xs mb-4">
                     <Scale size={16} /> Comparative Logic
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-4">Compare Page</h3>
                  <div className="prose text-slate-600 text-sm leading-relaxed mb-6">
                     <p>
                        The <strong>Compare Page</strong> acts as a product &quot;Battle Arena,&quot; designed to solve decision fatigue. Shoppers frequently stand in aisles holding two similar products (e.g., &quot;CeraVe vs Cetaphil&quot;), unable to distinguish which is actually better.
                     </p>
                     <p>
                        This feature accepts two inputs (which can be text names or uploaded photos of labels). The AI parses both simultaneously and performs a side-by-side audit. It is explicitly prompted to be &quot;opinionated&quot;—it must declare a mathematical winner, avoiding vague &quot;both are good&quot; answers.
                     </p>
                     <p>
                        The &quot;Winner Algorithm&quot; evaluates three metrics: <strong>Toxic Load</strong> (count of hazardous ingredients), <strong>Active Concentration</strong> (are the beneficial ingredients at the top of the list or hidden at the bottom?), and <strong>Value Ratio</strong> (ratio of cheap fillers like water/glycerin to active compounds).
                     </p>
                  </div>
               </div>
               <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-sm">
                  <h4 className="font-bold text-gray-900 text-sm mb-4">Decision Matrix</h4>
                  <div className="space-y-4">
                     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                        <GitBranch size={18} className="text-gray-400"/>
                        <span className="text-sm text-gray-700"><strong>Safety Profile:</strong> Which product has fewer allergens and carcinogens?</span>
                     </div>
                     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                        <GitBranch size={18} className="text-gray-400"/>
                        <span className="text-sm text-gray-700"><strong>Ingredient Quality:</strong> Natural extracts vs synthetic analogues.</span>
                     </div>
                     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                        <GitBranch size={18} className="text-gray-400"/>
                        <span className="text-sm text-gray-700"><strong>Label Honesty:</strong> Does the ingredient list match the front-of-box claims?</span>
                     </div>
                  </div>
               </div>
            </div>

            <hr className="border-slate-100" />

             {/* 3.4 Check Page */}
            <div className="grid md:grid-cols-2 gap-12 print:break-inside-avoid">
               <div>
                  <div className="inline-flex items-center gap-2 text-amber-600 font-bold uppercase tracking-widest text-xs mb-4">
                     <Microscope size={16} /> Targeted Analysis
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-4">Check Page</h3>
                  <div className="prose text-slate-600 text-sm leading-relaxed mb-6">
                     <p>
                        The <strong>Check Page</strong> offers granular, microscopic analysis of single ingredients. Its key differentiator is <strong>Context Awareness</strong>. In toxicology, &quot;the dose makes the poison,&quot; but the &quot;application site&quot; is equally important.
                     </p>
                     <p>
                        For example, <em>Citric Acid</em> is perfectly safe in orange juice (food context) but can be a severe irritant in eye drops (medical context). Standard apps often give a flat &quot;Safe&quot; or &quot;Unsafe&quot; rating. Ingredino asks the user for the &quot;Context&quot; (e.g., &quot;In a face cream&quot;).
                     </p>
                     <p>
                        The AI then evaluates the ingredient specifically for that use case. It checks if the ingredient is a known dermal irritant, a comedogenic (pore-clogging) agent, or safe for ingestion. It also performs a hierarchical check against major regulatory databases: first checking for explicit Bans (EU/FDA), then for Usage Limits (Concentration caps), and finally for general safety warnings.
                     </p>
                  </div>
               </div>
               <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-sm">
                  <h4 className="font-bold text-gray-900 text-sm mb-4">Database Hierarchy</h4>
                  <p className="text-xs text-gray-500 mb-6">
                     The model is prompted to cross-reference validity in this specific order:
                  </p>
                  <ul className="space-y-4">
                     <li className="flex items-start gap-3">
                        <div className="mt-1 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">1</div>
                        <div>
                           <strong className="text-sm text-gray-900 block">PubChem (NIH)</strong>
                           <span className="text-xs text-gray-500">Primary source for molecular toxicity, LD50 data, and chemical structure analysis.</span>
                        </div>
                     </li>
                     <li className="flex items-start gap-3">
                        <div className="mt-1 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">2</div>
                        <div>
                           <strong className="text-sm text-gray-900 block">European Commission CosIng</strong>
                           <span className="text-xs text-gray-500">The gold standard for cosmetic regulations, listing over 1,300 banned substances (compared to FDA&apos;s ~11).</span>
                        </div>
                     </li>
                     <li className="flex items-start gap-3">
                        <div className="mt-1 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">3</div>
                        <div>
                           <strong className="text-sm text-gray-900 block">FDA GRAS</strong>
                           <span className="text-xs text-gray-500">"Generally Recognized As Safe" database for food additives.</span>
                        </div>
                     </li>
                  </ul>
               </div>
            </div>

            <hr className="border-slate-100" />

            {/* 3.5 Product Search Page */}
            <div className="flex flex-col lg:flex-row-reverse gap-12 items-start print:break-inside-avoid">
               <div className="lg:w-1/2">
                  <div className="inline-flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-xs mb-4">
                     <Search size={16} /> Discovery & Grounding
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-6">Product Search Page</h3>
                  <div className="prose text-slate-600 leading-relaxed mb-6">
                     <p>
                        The <strong>Search Page</strong> is built to solve the problem of &quot;Invisible Risks&quot;—safety issues that cannot be found on the physical label, such as manufacturing contamination, recalls, or lawsuits. This feature utilizes the <strong>Google Search Tool</strong> within Gemini to access the live internet.
                     </p>
                     <p>
                        It operates on a <strong>Dual Intent Architecture</strong>. If a user queries a specific product (e.g., &quot;Olaplex No. 3&quot;), the system executes a targeted entity search, looking specifically for &quot;recalls,&quot; &quot;lawsuits,&quot; and &quot;formula changes&quot; related to that SKU. It effectively acts as a background check for the product.
                     </p>
                     <p>
                        If the user queries a category (e.g., &quot;Best Safe Sunscreen for Kids&quot;), the system shifts to &quot;Recommendation Mode.&quot; It scans highly-rated products, filters them through a &quot;clean label&quot; heuristic (prioritizing mineral actives over chemical ones), and returns a curated &quot;Top Pick&quot; with a detailed justification of why it was chosen over competitors.
                     </p>
                  </div>
               </div>
               <div className="lg:w-1/2 bg-slate-50 rounded-3xl p-8 border border-slate-200">
                   <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Globe size={18} /> Live Data Integration
                  </h4>
                  <div className="space-y-4">
                     <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                        <h5 className="font-bold text-blue-900 text-sm mb-2">Recall Detection</h5>
                        <p className="text-xs text-blue-800 leading-relaxed">
                           The model proactively searches FDA.gov and RAPEX (EU Safety Gate) databases. If a match is found, it overrides standard safety scores to issue a &quot;Critical Warning,&quot; protecting the user from recalled goods.
                        </p>
                     </div>
                     <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                        <h5 className="font-bold text-gray-900 text-sm mb-2">News Aggregation</h5>
                        <p className="text-xs text-gray-600 leading-relaxed">
                           It pulls 3-4 recent news articles, allowing users to see public sentiment and recent controversies that might not yet be reflected in official regulatory databases.
                        </p>
                     </div>
                  </div>
               </div>
            </div>

            <hr className="border-slate-100" />

            {/* 3.6 Chat Assistant */}
             <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-14 text-white relative overflow-hidden print:break-inside-avoid">
                <div className="absolute top-0 right-0 p-10 opacity-10">
                   <MessageCircle size={150} />
                </div>
                <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
                   <div>
                      <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-500/30">
                        Contextual RAG Assistant
                      </div>
                      <h3 className="text-3xl font-black mb-6">Contextual Chat Assistant</h3>
                      <div className="prose prose-invert text-slate-300 text-sm leading-relaxed mb-6">
                         <p>
                           Ingredino features a persistent Chat Assistant that is significantly more advanced than a standard chatbot. It utilizes a technique known as <strong>Context Injection</strong> to create a temporary, session-based RAG (Retrieval-Augmented Generation) experience.
                         </p>
                         <p>
                           When a user scans a product on the Analyzer page, the full JSON analysis result—including the ingredient list, safety score, and hidden additives—is stringified and injected into the Chat&apos;s <code>systemInstruction</code>. This gives the AI &quot;eyes&quot; on the current screen.
                         </p>
                         <p>
                           This allows users to ask relative questions like <em>&quot;Is the third ingredient safe for babies?&quot;</em> or <em>&quot;Why did this get a score of 45?&quot;</em> without re-typing the product name. The assistant acts as an expert consultant sitting next to the user, interpreting the raw data into conversational advice.
                         </p>
                      </div>
                   </div>
                   <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
                      <div className="flex flex-col gap-4">
                         <div className="self-end bg-emerald-600 text-white p-3 rounded-2xl rounded-br-none text-sm max-w-[80%]">
                            Is the preservative in this safe for sensitive skin?
                         </div>
                         <div className="self-start bg-slate-700 text-slate-200 p-3 rounded-2xl rounded-tl-none text-sm max-w-[90%] border border-slate-600">
                            <span className="text-emerald-400 font-bold block mb-1 text-xs uppercase">Context: Nivea Cream</span>
                            Based on the scan, this contains <strong>Phenoxyethanol</strong>. While generally safe, it can be a mild irritant for very sensitive skin or eczema. It scored a &quot;Caution&quot; rating in our analysis.
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* --- 4. SECURITY & INFRASTRUCTURE --- */}
        <section className="mb-20 print:break-inside-avoid">
           <div className="flex items-center gap-4 mb-10 border-b border-gray-200 pb-6">
            <span className="text-5xl font-black text-slate-200">04</span>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Security & Privacy Protocol</h2>
              <p className="text-sm text-slate-500 mt-1">Data handling and AI safety measures</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <Server className="text-indigo-500 mb-6" size={32} />
                <h4 className="font-bold text-gray-900 mb-3 text-lg">Stateless Architecture</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                   Ingredino operates on a strict privacy-first model. Images uploaded for analysis are processed in-memory via the Gemini API and are not persistently stored in any database. Once the session ends, the data evaporates. This ensures that sensitive health-related queries remain private to the user.
                </p>
             </div>
             <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <Lock className="text-emerald-500 mb-6" size={32} />
                <h4 className="font-bold text-gray-900 mb-3 text-lg">Deterministic AI Settings</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                   By strictly setting the model <code>temperature</code> to <code>0</code>, we ensure that safety assessments are consistent and reproducible. The same ingredient list will yield the same safety score every time. This eliminates AI &quot;hallucinations&quot; and ensures the tool behaves like a reliable scientific instrument rather than a creative writer.
                </p>
             </div>
             <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <Network className="text-blue-500 mb-6" size={32} />
                <h4 className="font-bold text-gray-900 mb-3 text-lg">Client-Side Logic</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                   The application is architected as a PWA (Progressive Web App). Heavy logic, including image compression and UI rendering, happens on the client. This reduces server load and allows for a snappy, responsive user experience even on slower mobile networks typical in grocery stores.
                </p>
             </div>
          </div>
        </section>

        {/* --- 5. REAL-WORLD IMPACT --- */}
        <section className="mb-20 print:break-inside-avoid">
           <div className="flex items-center gap-4 mb-10 border-b border-gray-200 pb-6">
            <span className="text-5xl font-black text-slate-200">05</span>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Real-World Impact & Strategic Importance</h2>
              <p className="text-sm text-slate-500 mt-1">Why Ingredino matters in the modern marketplace</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-[2.5rem] p-10 md:p-16 border border-emerald-100 relative overflow-hidden">
             {/* Background decoration */}
             <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
             
             <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                   <h3 className="text-3xl font-black text-gray-900 mb-6 leading-tight">
                     Democratizing <span className="text-emerald-600">Toxicology</span> for the Masses.
                   </h3>
                   <div className="prose prose-lg text-gray-600 leading-relaxed">
                      <p>
                        The true value of Ingredino lies in its ability to <strong>shift market power</strong>. Historically, chemical safety data has been locked behind paywalls, scientific jargon, and complex regulatory databases accessible only to industry insiders.
                      </p>
                      <p>
                        By placing a deterministic AI toxicologist in the pocket of every consumer, we are not just helping individuals avoid rashes or allergens; we are creating a systemic pressure for <strong>cleaner formulation</strong>. When transparency becomes instant and free, manufacturers can no longer rely on obfuscation to sell inferior or hazardous products.
                      </p>
                   </div>
                </div>
                
                <div className="space-y-6">
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100/50 flex items-start gap-4">
                      <div className="bg-rose-100 p-3 rounded-full text-rose-600 flex-shrink-0">
                         <HeartPulse size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-gray-900 text-lg">Preventative Health Outcomes</h4>
                         <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                           By identifying endocrine disruptors (parabens, phthalates) before purchase, users proactively reduce their lifetime "toxic load," potentially lowering risks of hormonal imbalances and chronic sensitivities.
                         </p>
                      </div>
                   </div>

                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100/50 flex items-start gap-4">
                      <div className="bg-blue-100 p-3 rounded-full text-blue-600 flex-shrink-0">
                         <Scale size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-gray-900 text-lg">Market Accountability</h4>
                         <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                           "Greenwashing" becomes impossible. Brands claiming "Natural" while using synthetic preservatives are instantly flagged, forcing honest labeling practices across the industry.
                         </p>
                      </div>
                   </div>

                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100/50 flex items-start gap-4">
                      <div className="bg-amber-100 p-3 rounded-full text-amber-600 flex-shrink-0">
                         <Globe size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-gray-900 text-lg">Environmental Awareness</h4>
                         <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                           Beyond personal health, the app flags environmentally destructive ingredients like Palm Oil and Microplastics, connecting individual consumption habits to global ecological impact.
                         </p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <div className="mt-20 pt-10 border-t-2 border-slate-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:mt-10">
           <div>
              <h4 className="font-bold text-gray-900 text-lg">Ingredino Technical Division</h4>
              <p className="text-slate-500 text-sm">Automated Technical Specification Report</p>
           </div>
           <button 
             id="download-btn"
             onClick={handleDownload}
             disabled={isDownloading}
             className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-xl flex items-center gap-3 print:hidden disabled:opacity-50 disabled:cursor-wait"
           >
             {isDownloading ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
             {isDownloading ? 'Generating PDF...' : 'Download PDF Report'}
           </button>
        </div>

      </div>
    </div>
  );
};

export default DetailedReportPage;
