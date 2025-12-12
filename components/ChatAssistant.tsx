
import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Sparkles, Bot, User, Loader2, Minimize2 } from 'lucide-react';
import { Chat } from "@google/genai";
import { createContextAwareChat } from '../services/geminiService';
import { useChat } from './ChatContext';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatAssistant: React.FC = () => {
  const { contextData, contextType } = useChat();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize or Re-initialize Chat Session when context changes
  useEffect(() => {
    const dataString = contextData ? JSON.stringify(contextData, null, 2) : '';
    const typeLabel = contextData ? contextType : 'General Safety';
    
    // Create new session
    const newChat = createContextAwareChat(dataString, typeLabel);
    setChatSession(newChat);

    // Set initial greeting based on context
    if (contextData) {
      setMessages([{ role: 'model', text: `Hi! I've analyzed the ${contextType.toLowerCase()} results. Ask me anything about the ingredients, risks, or safety score! 👋` }]);
      // Removed setIsOpen(true) to prevent auto-opening
    } else {
      setMessages([{ role: 'model', text: `Hi! I'm Ingredino AI. I can help you understand ingredients, chemical risks, and product safety. How can I help you today? 🌿` }]);
    }
  }, [contextData, contextType]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const result = await chatSession.sendMessage({ message: userMsg });
      const responseText = result.text;
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now. Please try again later. 🔌" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Chat Window */}
      <div className={`
        bg-white rounded-2xl shadow-2xl border border-gray-200 w-[350px] md:w-[400px] 
        transition-all duration-300 origin-bottom-right pointer-events-auto overflow-hidden
        ${isOpen ? 'scale-100 opacity-100 mb-4 translate-y-0' : 'scale-90 opacity-0 translate-y-10 h-0 w-0 overflow-hidden'}
      `}>
        {/* Header */}
        <div className="bg-gray-900 p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
             <div className="bg-emerald-500 p-1.5 rounded-lg">
               <Bot size={20} className="text-white" />
             </div>
             <div>
               <h3 className="font-bold text-sm">Ingredino Assistant</h3>
               <p className="text-[10px] text-gray-400 flex items-center gap-1">
                 <span className={`w-1.5 h-1.5 rounded-full ${contextData ? 'bg-emerald-500 animate-pulse' : 'bg-gray-500'}`}></span>
                 {contextData ? `Analyzing ${contextType}` : 'Ready to help'}
               </p>
             </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
            <Minimize2 size={18} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="h-[400px] overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
           {messages.map((msg, idx) => (
             <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles size={14} className="text-emerald-600" />
                  </div>
                )}
                <div className={`
                  max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm
                  ${msg.role === 'user' 
                    ? 'bg-gray-900 text-white rounded-br-none' 
                    : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'}
                `}>
                   {msg.text}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-1">
                    <User size={14} className="text-gray-500" />
                  </div>
                )}
             </div>
           ))}
           {isTyping && (
             <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-1">
                   <Sparkles size={14} className="text-emerald-600" />
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex items-center gap-1">
                   <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                   <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                   <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
             </div>
           )}
           <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
           <input 
             type="text" 
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={handleKeyPress}
             placeholder={contextData ? "Ask about these results..." : "Ask about ingredients..."}
             className="flex-1 bg-gray-50 text-gray-900 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 border border-transparent focus:bg-white transition-all"
           />
           <button 
             onClick={handleSend}
             disabled={!input.trim() || isTyping}
             className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
           >
             <Send size={18} />
           </button>
        </div>
      </div>

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto group flex items-center gap-3 bg-gray-900 hover:bg-black text-white px-5 py-4 rounded-full shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1"
        >
          <span className="font-bold text-sm max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-500 whitespace-nowrap opacity-0 group-hover:opacity-100">
            {contextData ? 'Ask About Results' : 'Ask AI Assistant'}
          </span>
          <MessageCircle size={24} className="animate-pulse-fast group-hover:animate-none" />
          
          {/* Notification Badge */}
          {contextData && <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>}
        </button>
      )}

    </div>
  );
};

export default ChatAssistant;
