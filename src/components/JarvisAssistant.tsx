import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'model';
  text: string;
}

export function JarvisAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'voice' | 'chat' | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    const newMessages: Message[] = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setInputValue('');
    setIsTyping(true);

    try {
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: 'You are Jarvis, a bold, confident, slightly sassy, and highly motivational AI fitness assistant for the KINETIC app. Your goal is to push the user to their absolute limits with sharp wit and unwavering belief in their potential. Keep responses brief, powerful, and iconic. Use fitness terms like "evolution", "kinetic load", and "maximal output".',
        }
      });

      const result = await chat.sendMessage({
        message: text,
      });

      const responseText = result.text || "Connection to neural core failed. Don't let it be an excuse for a weak set.";
      setMessages([...newMessages, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error('Jarvis Error:', error);
      setMessages([...newMessages, { role: 'model', text: "Systems glitching. Still better than your form. Try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleStartVoice = () => {
    setMode('voice');
    setIsOpen(true);
    setIsListening(true);
    // Simulate listening for 2 seconds then respond
    setTimeout(() => {
      setIsListening(false);
      handleSendMessage("Analyze my performance and give me a motivational kick.");
    }, 3000);
  };

  const handleStartChat = () => {
    setMode('chat');
    setIsOpen(true);
  };

  const handlePointerDown = () => {
    longPressTimer.current = setTimeout(() => {
      handleStartChat();
      longPressTimer.current = null;
    }, 600) as any;
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      handleStartVoice();
      longPressTimer.current = null;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      {/* Assistant UI Overlays */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0e0e0e]/95 backdrop-blur-xl pointer-events-auto flex items-center justify-center px-6"
          >
            {mode === 'voice' ? (
              <div className="flex flex-col items-center gap-12 max-w-md w-full text-center">
                <motion.div 
                  animate={{ 
                    scale: [1, 1.2, 1],
                    boxShadow: [
                      "0 0 20px rgba(255, 0, 0, 0.2)",
                      "0 0 60px rgba(255, 0, 0, 0.6)",
                      "0 0 20px rgba(255, 0, 0, 0.2)"
                    ]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-32 h-32 rounded-full border-4 border-red-500/50 flex items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-red-600 shadow-[0_0_30px_rgba(255,0,0,0.8)]" />
                </motion.div>
                
                <div className="space-y-4">
                  <h3 className="font-headline text-3xl font-black italic uppercase text-red-500 tracking-tighter">
                    {isListening ? "Listening..." : "Jarvis Processing"}
                  </h3>
                  <p className="text-on-surface-variant font-body">
                    {messages.length > 0 ? messages[messages.length - 1].text : "Speak. Make it worth my processing power."}
                  </p>
                </div>

                <button 
                  onClick={() => setIsOpen(false)}
                  className="px-8 py-3 border border-red-500/20 rounded-full text-red-500 font-headline font-bold uppercase tracking-widest text-xs"
                >
                  Terminate Link
                </button>
              </div>
            ) : (
              <div className="w-full max-w-lg h-[80vh] flex flex-col bg-surface-container-low rounded-3xl border border-red-500/10 overflow-hidden shadow-2xl">
                <header className="p-6 flex justify-between items-center border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_rgba(255,0,0,0.5)]" />
                    <span className="font-headline font-bold uppercase italic text-red-500">Jarvis Context Engine</span>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-white transition-colors">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </header>

                <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                  {messages.length === 0 && (
                    <div className="text-center py-12 space-y-4">
                      <span className="material-symbols-outlined text-red-500 text-5xl">bolt</span>
                      <p className="text-on-surface-variant font-body italic text-sm">
                        "Stop waiting. Start your workout now. Every second wasted is an evolution missed."
                      </p>
                    </div>
                  )}
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] px-4 py-3 rounded-2xl font-body text-sm ${
                        m.role === 'user' 
                          ? 'bg-red-600 text-white rounded-tr-none' 
                          : 'bg-surface-container-high text-on-surface rounded-tl-none border-l-2 border-red-500/50'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-surface-container-high rounded-full px-4 py-2 flex gap-1 items-center">
                        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} className="w-1 h-1 rounded-full bg-red-500" />
                        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-1 h-1 rounded-full bg-red-500" />
                        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-1 h-1 rounded-full bg-red-500" />
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="p-6 bg-surface-container border-t border-white/5">
                  <div className="flex gap-3">
                    <input 
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                      placeholder="Input command..."
                      className="flex-1 bg-surface-container-highest border-none rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-red-500/50"
                    />
                    <button 
                      onClick={() => handleSendMessage(inputValue)}
                      className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined">send</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button Container */}
      <div className="absolute bottom-24 right-6 pointer-events-auto">
        <button
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="group relative w-16 h-16 rounded-full flex items-center justify-center overflow-hidden transition-all active:scale-95"
        >
          {/* Outer Glow & Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a0000] to-[#8b0000] opacity-90 group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-0 border border-red-500/50 rounded-full shadow-[0_0_20px_rgba(255,0,0,0.4)] group-hover:shadow-[0_0_30px_rgba(255,0,0,0.6)] group-hover:border-red-500/80 transition-all" />
          
          {/* Arc Reactor Core SVG */}
          <div className="relative z-10 w-10 h-10 flex items-center justify-center">
            {/* Center Core */}
            <motion.div 
               animate={{ 
                 opacity: [0.6, 1, 0.6],
                 scale: [0.95, 1.05, 0.95]
               }}
               transition={{ duration: 2, repeat: Infinity }}
               className="absolute w-4 h-4 bg-red-600 rounded-full shadow-[0_0_15px_rgba(255,0,0,1)]"
            />
            
            {/* Rotating Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg className="w-full h-full" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255, 0, 0, 0.3)" strokeWidth="1" strokeDasharray="4 8" />
                <circle cx="20" cy="20" r="12" fill="none" stroke="rgba(255, 0, 0, 0.4)" strokeWidth="0.5" strokeDasharray="2 4" />
                <path d="M 20 4 L 20 8 M 36 20 L 32 20 M 20 36 L 20 32 M 4 20 L 8 20" stroke="rgba(255, 0, 0, 0.6)" strokeWidth="1" />
              </svg>
            </motion.div>
            
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg className="w-full h-full" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255, 0, 0, 0.2)" strokeWidth="0.5" strokeDasharray="6 12" />
              </svg>
            </motion.div>
          </div>

          {/* Interaction Pulse Overlay */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            whileTap={{ 
              scale: 4, 
              opacity: [0.5, 0], 
              transition: { duration: 0.5 }
            }}
            className="absolute inset-0 bg-red-400 rounded-full mix-blend-overlay"
          />
        </button>
      </div>

    </div>
  );
}
