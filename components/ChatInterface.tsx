import React, { useState, useRef, useEffect } from 'react';
import { Nyaya, ChatMessage } from '../types';
import { generateNyayaExplanation } from '../services/gemini';
import { Send, User, Sparkles, Loader2, BookOpen } from 'lucide-react';

interface ChatInterfaceProps {
  initialContext?: Nyaya | null;
  onClearContext: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialContext, onClearContext }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: "Namaste. I am your guide to the Laukika Nyāyakośa. You can ask me to explain any maxim or discuss their philosophical implications.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasShownContext, setHasShownContext] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Handle initial context (if user clicked "Ask AI" from a card)
  useEffect(() => {
    if (initialContext && !hasShownContext) {
      const contextMsg: ChatMessage = {
        role: 'user',
        content: `I would like to know more about ${initialContext.sanskritName} (${initialContext.meaning}).`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, contextMsg]);
      setIsLoading(true);
      setHasShownContext(true);

      generateNyayaExplanation("Please explain this concept in depth.", initialContext.id)
        .then(response => {
           setMessages(prev => [...prev, {
             role: 'model',
             content: response || "I'm meditating on this. Please try again.",
             timestamp: new Date()
           }]);
        })
        .finally(() => setIsLoading(false));
    }
  }, [initialContext, hasShownContext]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // If there is an active context, keep using it for the API call
    const contextId = initialContext?.id;
    const responseText = await generateNyayaExplanation(userMsg.content, contextId);

    const aiMsg: ChatMessage = {
      role: 'model',
      content: responseText || "Error connecting to wisdom source.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 h-[calc(100vh-140px)] flex flex-col">
      <div className="bg-white rounded-2xl shadow-xl flex-grow flex flex-col overflow-hidden border border-stone-200">
        
        {/* Chat Header */}
        <div className="bg-amber-50 p-4 border-b border-amber-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
             </div>
             <div>
               <h3 className="font-serif font-bold text-stone-800">Ask Acharya</h3>
               <p className="text-xs text-stone-500">AI Scholar powered by Gemini</p>
             </div>
          </div>
          {initialContext && (
            <div className="hidden md:flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-amber-200 text-xs text-amber-800">
              <BookOpen className="w-3 h-3" />
              Context: {initialContext.sanskritName}
              <button onClick={onClearContext} className="ml-2 hover:bg-stone-100 rounded-full w-4 h-4 flex items-center justify-center">×</button>
            </div>
          )}
        </div>

        {/* Messages Area */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-stone-50/30">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              
              {msg.role === 'model' && (
                 <div className="w-8 h-8 rounded-full bg-amber-600 flex-shrink-0 flex items-center justify-center text-white mt-1">
                   <Sparkles className="w-4 h-4" />
                 </div>
              )}

              <div className={`max-w-[80%] rounded-2xl px-5 py-3 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-stone-800 text-white rounded-tr-none' 
                  : 'bg-white text-stone-800 border border-stone-100 rounded-tl-none prose prose-sm'
              }`}>
                {msg.role === 'model' 
                  ? <div dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br/>') }} />
                  : msg.content
                }
              </div>

              {msg.role === 'user' && (
                 <div className="w-8 h-8 rounded-full bg-stone-300 flex-shrink-0 flex items-center justify-center text-stone-600 mt-1">
                   <User className="w-4 h-4" />
                 </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start gap-3">
               <div className="w-8 h-8 rounded-full bg-amber-600 flex-shrink-0 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" />
               </div>
               <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-stone-100 shadow-sm flex items-center gap-2">
                 <Loader2 className="w-4 h-4 animate-spin text-amber-600" />
                 <span className="text-xs text-stone-500 font-medium">Consulting texts...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-stone-100">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={initialContext ? `Ask a follow-up about ${initialContext.sanskritName}...` : "Ask about any Nyāya..."}
              className="w-full pl-4 pr-12 py-4 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-stone-50"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          { !process.env.API_KEY && <p className="text-center text-xs text-red-500 mt-2">Note: API Key not detected. Chat will simulate responses.</p> }
        </div>
      </div>
    </div>
  );
};
