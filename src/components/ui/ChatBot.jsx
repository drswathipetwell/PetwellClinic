import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, MessageSquare, Phone, Calendar, ShieldPlus, ArrowRight, RotateCcw, ChevronDown } from 'lucide-react';
import ChatMessage from './ChatMessage';
import { clinicInfo } from '@/data/siteConfig';

const MAIN_MENU = ['Book Appointment', 'Our Services', 'Meet Dr. Swathi', 'Emergency Info'];

export default function ChatBot({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to Petwell Clinic. I'm here to ensure you and your pet have a seamless experience. How can I assist you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [context, setContext] = useState(null);
  const [suggestions, setSuggestions] = useState(MAIN_MENU);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current;
      requestAnimationFrame(() => {
        const { scrollHeight, clientHeight, scrollTop } = scrollContainer;
        const isNearBottom = scrollHeight - clientHeight - scrollTop < 150;
        if (isNearBottom || messages.length <= 2) {
          scrollContainer.scrollTo({ top: scrollHeight - clientHeight, behavior: 'smooth' });
        }
      });
    }
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    const userMessage = text || input;
    if (!userMessage.trim()) return;

    if (!text) setInput('');
    setMessages(prev => [...prev, { id: Date.now(), text: userMessage, isBot: false }]);
    
    setIsTyping(true);
    setSuggestions([]); 
    
    setTimeout(() => {
      const result = getSmartResponse(userMessage);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: result.text, isBot: true }]);
      setSuggestions(result.suggestions);
      setContext(result.newContext);
      setIsTyping(false);
    }, 900);
  };

  const getSmartResponse = (query) => {
    const q = query.toLowerCase().trim();
    
    // Global "Back to Menu"
    if (q.includes('menu') || q.includes('back')) {
      return {
        text: "Returning to the main menu. What would you like to explore next?",
        suggestions: MAIN_MENU,
        newContext: null
      };
    }

    // Contextual Flows
    if (context === 'booking_flow') {
      if (q.includes('yes') || q.includes('how')) {
        return {
          text: "Simply fill out our online form with your pet's details. Once submitted, our team will reach out via Phone or WhatsApp to finalize your slot. Would you like to go there now?",
          suggestions: ['Go to Booking', 'Main Menu'],
          newContext: null
        };
      }
    }

    if (context === 'services_flow') {
      if (q.includes('surgery')) {
        return {
          text: "Safe, expert surgery is one of our specialities. From routine spaying to complex procedures, we prioritize recovery and pain management. Shall I tell you about Dr. Swathi's qualifications?",
          suggestions: ['Meet Dr. Swathi', 'Main Menu'],
          newContext: null
        };
      }
    }

    // Main Intents
    if (q.includes('book') || q.includes('appointment')) {
      return {
        text: `We'd love to welcome your pet. We offer slots from 9 AM to 7 PM. Shall I explain our quick 2-step booking process?`,
        suggestions: ['Yes, Explain', 'Opening Hours', 'Main Menu'],
        newContext: 'booking_flow'
      };
    }

    if (q.includes('service') || q.includes('what you do')) {
      return {
        text: "We provide comprehensive care including vaccinations, digital X-rays, non-invasive ultrasound, and professional grooming. Any specific area you're interested in?",
        suggestions: ['Surgery Support', 'Grooming', 'Diagnostics', 'Main Menu'],
        newContext: 'services_flow'
      };
    }

    if (q.includes('swathi') || q.includes('doctor') || q.includes('who')) {
      return {
        text: "Dr. Swathi is our lead veterinarian, dedicated to combining medical excellence with a compassionate touch. She treats every patient like family.",
        suggestions: ['Our Philosophy', 'Book Visit', 'Main Menu'],
        newContext: null
      }
    }

    if (q.includes('emergency')) {
      return {
        text: `🚨 URGENT: If your pet needs immediate help, call ${clinicInfo.phone} now. We provide rapid stabilization for trauma. Note: Sundays are Emergency-Only.`,
        suggestions: ['Call Clinic', 'Get Directions', 'Main Menu'],
        newContext: null
      };
    }

    if (q.includes('hour') || q.includes('when')) {
      return {
        text: `We are open Weekdays (${clinicInfo.hours.weekdays}) and Saturdays (${clinicInfo.hours.saturday}). Sundays are for emergencies only. Do you have a preferred time in mind?`,
        suggestions: ['Book Appointment', 'Main Menu'],
        newContext: null
      }
    }

    return {
      text: "I want to be as helpful as possible. Please select an option below or ask about our services, booking, or clinic hours.",
      suggestions: MAIN_MENU,
      newContext: null
    };
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          className="fixed bottom-24 right-6 w-[400px] max-w-[calc(100vw-40px)] h-[600px] max-h-[calc(100vh-120px)] bg-white rounded-3xl shadow-2xl border border-border-soft flex flex-col z-[60] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-primary px-6 py-5 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <ShieldPlus size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Petwell Helper</h3>
                <div className="flex items-center gap-1.5 text-[10px] opacity-70 uppercase tracking-wider font-bold">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  Live Assistant
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            data-lenis-prevent
            className="flex-1 overflow-y-auto overflow-x-hidden p-6 space-y-4 custom-scrollbar bg-gray-50/20"
            style={{ overscrollBehavior: 'contain' }}
          >
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg.text} isBot={msg.isBot} />
            ))}
            {isTyping && (
              <div className="flex gap-1.5 bg-white border border-border-soft w-fit px-3 py-2 rounded-2xl ml-10">
                <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce" />
              </div>
            )}
          </div>

          {/* Compact Suggestions */}
          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                data-lenis-prevent
                className="px-6 py-3 flex flex-wrap gap-2 border-t border-border-soft bg-white shrink-0"
              >
                {suggestions.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleSend(option)}
                    className="bg-primary/5 hover:bg-primary border border-primary/20 hover:border-primary px-3 py-1.5 rounded-full text-[12px] font-semibold text-primary hover:text-white transition-all active:scale-95 flex items-center gap-1.5 group"
                  >
                    {option === 'Main Menu' && <RotateCcw size={12} />}
                    {option}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input */}
          <div className="p-4 bg-white border-t border-border-soft shrink-0">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center gap-2 bg-gray-50 rounded-xl p-1.5 border border-transparent focus-within:border-primary/20 transition-all"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm px-2 text-text-dark"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 bg-primary text-white rounded-lg disabled:opacity-20 transition-all"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
