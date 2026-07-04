import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { ScamTrendChart } from './ScamTrendChart';

interface ProfileTabProps {
  userEmail?: string;
  totalSaved: number;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  userEmail = 'vloggerpankaj0@gmail.com',
  totalSaved
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial friendly greetings from RoamSync AI
    setMessages([
      {
        id: 'initial-1',
        role: 'model',
        text: `🇮🇳 Namaste Pankaj! Welcome to your RoamSync dashboard. 

I am your global Delhi Travel Buddy, available 24/7. Ask me anything about Delhi survival tactics, taxi rates, bargaining tricks, or translate English phrases to local Hindi on-the-go! 

What part of Delhi are we conquering today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setInput('');
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, text: m.text }))
        })
      });
      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        role: 'model',
        text: data.text || 'Sorry, I got a bit confused. Can you try rephrasing that?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        role: 'model',
        text: 'Error: Could not connect to the backend travel engine. Please check if your Express dev server is running on port 3000!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChipClick = (query: string) => {
    handleSendMessage(query);
  };

  const helperChips = [
    { label: '💸 Bargaining Hacks', query: 'Give me 3 clever Hindi bargaining phrases and how to use them to get fair pricing at flea markets.' },
    { label: '🚇 Metro Interchange', query: 'How does the Rajiv Chowk Metro station work? Give me quick tips on avoiding rush hour crowd stampedes.' },
    { label: '🗣️ Translate "Less Spicy"', query: 'How do I tell an Indian food vendor to make my street food non-spicy, hygienic, and use mineral water?' },
    { label: '🚨 Spot Taxi Hustlers', query: 'What is the correct auto-rickshaw rate per kilometer in Delhi, and what should I do if they refuse to turn on the meter?' }
  ];

  return (
    <div className="px-margin-mobile space-y-6 max-w-4xl mx-auto">
      
      {/* Profile Card Info */}
      <section className="bg-white rounded-2xl border border-outline-variant p-6 shadow-soft flex flex-col md:flex-row items-center gap-6">
        {/* Profile Avatar */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary-container flex items-center justify-center text-white border-2 border-primary shadow-sm font-bold text-2xl">
            P
          </div>
          <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white text-[10px]" title="Reputation Level Active">
            ✓
          </span>
        </div>

        {/* User Details */}
        <div className="text-center md:text-left space-y-1 flex-1">
          <h2 className="text-xl font-bold text-on-surface tracking-tight">Pankaj Sharma</h2>
          <p className="text-xs text-stone-500 font-mono">{userEmail}</p>
          
          {/* Reputation Badges */}
          <div className="flex flex-wrap justify-center md:justify-start gap-1.5 pt-1">
            <span className="px-2.5 py-0.5 rounded-full bg-primary text-white text-[9px] font-bold uppercase tracking-wider">
              🏆 Delhi Insider
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[9px] font-bold uppercase tracking-wider">
              🛡️ Scam Buster
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200 text-[9px] font-bold uppercase tracking-wider">
              🌶️ Food Explorer
            </span>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-3 gap-2 w-full md:w-auto divide-x divide-outline-variant/60">
          <div className="text-center px-4">
            <span className="block text-lg font-bold text-primary">12</span>
            <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">Verified Spots</span>
          </div>
          <div className="text-center px-4">
            <span className="block text-lg font-bold text-primary">{totalSaved}</span>
            <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">Saved Coordinates</span>
          </div>
          <div className="text-center px-4">
            <span className="block text-lg font-bold text-error">4</span>
            <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">Scams Blocked</span>
          </div>
        </div>
      </section>

      {/* Scam Trend Chart Visualizer */}
      <ScamTrendChart />

      {/* RoamSync Global AI Assistant */}
      <section className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-soft flex flex-col h-[520px]">
        {/* Chat Header */}
        <div className="bg-primary text-white px-5 py-4 flex items-center justify-between border-b border-primary-container shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary-container/40 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg animate-pulse">chat</span>
            </div>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider leading-none">Global Delhi AI Companion</h3>
              <p className="text-[9px] text-primary-fixed-dim font-medium mt-0.5">Powered by Gemini 3.5 Flash</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Live Support</span>
          </div>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/50">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col max-w-[85%] ${
                m.role === 'user' ? 'self-end items-end ml-auto' : 'self-start items-start mr-auto'
              }`}
            >
              <div
                className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line shadow-2xs ${
                  m.role === 'user'
                    ? 'bg-secondary-container text-on-secondary-container rounded-br-none font-medium'
                    : 'bg-stone-200/80 text-on-surface rounded-bl-none'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[8px] font-bold text-stone-400 mt-1 uppercase tracking-widest px-1">
                {m.timestamp}
              </span>
            </div>
          ))}

          {isLoading && (
            <div className="bg-stone-200/60 rounded-2xl p-4 text-xs max-w-[85%] rounded-bl-none shadow-2xs flex items-center gap-1.5 self-start mr-auto">
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></span>
              <span className="text-[10px] text-stone-500 italic ml-1">Delhi Guide drafting tactics...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Helper Chips */}
        <div className="p-3 bg-white border-t border-outline-variant flex gap-2 overflow-x-auto shrink-0 custom-scrollbar">
          {helperChips.map((c, idx) => (
            <button
              key={idx}
              onClick={() => handleChipClick(c.query)}
              disabled={isLoading}
              className="px-3.5 py-2 bg-stone-50 border border-outline-variant rounded-full text-[10px] font-semibold text-on-surface-variant hover:border-primary hover:text-primary whitespace-nowrap transition-all duration-200 disabled:opacity-50 cursor-pointer shadow-2xs"
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="flex border-t border-outline-variant bg-white p-2 shrink-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(input)}
            disabled={isLoading}
            placeholder="Type any travel doubt, bargaining query, or Hindi phrases..."
            className="flex-1 px-4 py-3 text-xs border border-outline-variant rounded-xl focus:ring-1 focus:ring-primary focus:border-primary focus:outline-hidden bg-stone-50"
          />
          <button
            onClick={() => handleSendMessage(input)}
            disabled={isLoading || !input.trim()}
            className="ml-2 px-5 bg-primary hover:bg-primary-container text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer shadow-sm active:scale-95 shrink-0"
          >
            Send <span className="material-symbols-outlined text-sm font-semibold">send</span>
          </button>
        </div>
      </section>
    </div>
  );
};
