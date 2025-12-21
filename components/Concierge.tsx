import React, { useState, useEffect, useRef } from 'react';
import { Send, Map, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { createChatSession, sendMessageToConcierge } from '../services/gemini';
import { ChatMessage, GroundingMetadata } from '../types';
import { Chat } from '@google/genai';
import ReactMarkdown from 'react-markdown';

export const Concierge: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi Michelle! I'm your apartment concierge. Need to find a coffee shop, or want to know how to use the TV?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      chatSessionRef.current = createChatSession();
      if (!chatSessionRef.current) {
        setApiError(true);
      }
    } catch (error) {
      console.error('Error initializing chat:', error);
      setApiError(true);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSessionRef.current) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const { text, groundingMetadata } = await sendMessageToConcierge(chatSessionRef.current, userMsg);
      setMessages(prev => [...prev, { role: 'model', text, groundingMetadata }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Oops, I disconnected briefly. Mind trying again?", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100 flex flex-col h-[600px]">
        {/* Header */}
        <div className="bg-stone-900 p-6 flex items-center gap-4">
          <div className="p-3 bg-stone-800 rounded-full">
            <Sparkles className="text-rose-400" size={24} />
          </div>
          <div>
            <h2 className="text-white font-serif text-xl">The Concierge</h2>
            <p className="text-stone-400 text-sm">Powered by Gemini • Ask about the apartment or neighborhood</p>
          </div>
        </div>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 bg-stone-50 space-y-6">
          {apiError && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
              <strong>API Key Missing:</strong> The Gemini AI concierge needs an API key to work. Add your <code className="bg-yellow-100 px-1 rounded">GEMINI_API_KEY</code> to a <code className="bg-yellow-100 px-1 rounded">.env</code> file in the project root.
            </div>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-rose-500' : 'bg-stone-200'}`}>
                {msg.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-stone-600" />}
              </div>
              
              <div className={`max-w-[80%] space-y-2`}>
                <div className={`p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-rose-500 text-white rounded-tr-sm' 
                    : 'bg-white border border-stone-100 text-stone-800 rounded-tl-sm shadow-sm'
                }`}>
                  <div className="prose prose-sm prose-stone max-w-none">
                     <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                </div>

                {/* Map/Grounding Chips */}
                {msg.groundingMetadata?.groundingChunks && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {msg.groundingMetadata.groundingChunks.map((chunk, cIdx) => {
                      if (chunk.maps?.uri) {
                        return (
                          <a 
                            key={cIdx} 
                            href={chunk.maps.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors"
                          >
                            <Map size={14} />
                            {chunk.maps.title || "View on Maps"}
                          </a>
                        );
                      }
                       if (chunk.web?.uri) {
                        return (
                          <a 
                            key={cIdx} 
                            href={chunk.web.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-stone-200 text-stone-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-stone-300 transition-colors"
                          >
                            <div className="w-3 h-3 rounded-full bg-stone-400" />
                            {chunk.web.title || "Source"}
                          </a>
                        );
                      }
                      return null;
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
               <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-stone-600" />
               </div>
               <div className="bg-white border border-stone-100 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-stone-400" />
                  <span className="text-stone-400 text-sm">Thinking...</span>
               </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-stone-100">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about nearby shops, wifi, or laundry..."
              className="flex-1 bg-stone-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500 rounded-xl px-4 py-3 outline-none transition-all placeholder:text-stone-400"
              disabled={isLoading}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-stone-900 text-white p-3 rounded-xl hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};