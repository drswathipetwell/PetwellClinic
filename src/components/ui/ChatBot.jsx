import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, MessageSquare, Phone, Calendar, ShieldPlus, ArrowRight, RotateCcw, ChevronDown, Store, ShoppingBag, Stethoscope, Activity, Thermometer, Syringe } from 'lucide-react';
import ChatMessage from './ChatMessage';
import { clinicInfo } from '@/data/siteConfig';

const CHAT_FLOW = {
  start: {
    text: "Welcome! I am Pettobot, your Petwell Clinic assistant. Is your pet sick today? 🐾",
    suggestions: ['Yes', 'No']
  },
  not_sick: {
    text: "No problem! We have a great selection of pet supplies and wellness products available at our clinic. How can we help you today?",
    suggestions: ['Visit Store', 'Buy Pet Products', 'Back to Start']
  },
  sick_issue: {
    text: "I'm sorry to hear that. What is the issue your pet is facing?",
    suggestions: ['Vaccination', 'Skin Infection', 'Diagnosis', 'Vomiting / Diarrhea', 'Surgeries / Other']
  },
  vaccination: {
    text: "Vaccinations are essential for your pet's long-term health. We can schedule a professional vaccination for your pet right away.",
    suggestions: ['Book Appointment', 'Back to Issue List']
  },
  skin: {
    text: "Skin infections can be uncomfortable. We suggest a primary soothing treatment and a gentle antiseptic wash. Would you like to book an appointment for a specialist checkup?",
    suggestions: ['Book Appointment', 'Back to Issue List']
  },
  diagnosis: {
    text: "We provide comprehensive diagnostic testing to find the root cause of health issues. Which test is required?",
    suggestions: ['Blood Test', 'USG (Ultrasound)', 'X-ray', 'Cytology', 'Back to Issue List']
  },
  diagnosis_selected: {
    text: "Understood. Our state-of-the-art diagnostic equipment will help us provide the best care for your pet. Let's schedule this test.",
    suggestions: ['Book Appointment', 'Back to Issue List']
  },
  vomiting_duration: {
    text: "Vomiting or Diarrhea can be serious. How long has this been occurring?",
    suggestions: ['Less than 24 Hours', 'More than 24 Hours']
  },
  vomiting_vax: {
    text: "Is your pet up to date with their vaccinations?",
    suggestions: ['Yes, Up to date', 'No / Overdue']
  },
  vomiting_suggest: {
    text: "Please keep your pet hydrated. We suggest immediate treatment to prevent dehydration and manage the symptoms. We recommend booking an appointment immediately.",
    suggestions: ['Book Appointment', 'Back to Issue List']
  },
  other_ask: {
    text: "What specific health problem is your pet experiencing?",
    suggestions: ['Surgery Inquiry', 'Chronic Issue', 'Other Health Concern', 'Back to Issue List']
  },
  other_result: {
    text: "For surgeries and complex health issues, a physical checkup is mandatory to ensure the safety and best treatment path for your pet.",
    suggestions: ['Book Physical Checkup', 'Back to Issue List']
  }
};

import { useNavigate } from 'react-router-dom';

export default function ChatBot({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, text: CHAT_FLOW.start.text, isBot: true }
  ]);
  const [currentNode, setCurrentNode] = useState('start');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleAction = (option) => {
    setMessages(prev => [...prev, { id: Date.now(), text: option, isBot: false }]);
    setIsTyping(true);

    setTimeout(() => {
      let nextNode = 'start';
      let customText = "";

      // Logic for state transitions based on options
      if (currentNode === 'start') {
        nextNode = option === 'Yes' ? 'sick_issue' : 'not_sick';
      } else if (currentNode === 'not_sick') {
        if (option === 'Back to Start') nextNode = 'start';
        else {
          customText = option === 'Visit Store' 
            ? "We are located at Anandbagh, Secunderabad. Come visit us for premium pet care!" 
            : "We stock premium pet food, supplements, and grooming tools. Visit our clinic to see our full range.";
          nextNode = 'not_sick'; // Stay on node but show different text
        }
      } else if (currentNode === 'sick_issue') {
        if (option === 'Vaccination') nextNode = 'vaccination';
        else if (option === 'Skin Infection') nextNode = 'skin';
        else if (option === 'Diagnosis') nextNode = 'diagnosis';
        else if (option === 'Vomiting / Diarrhea') nextNode = 'vomiting_duration';
        else if (option === 'Surgeries / Other') nextNode = 'other_ask';
      } else if (['vaccination', 'skin', 'diagnosis_selected', 'vomiting_suggest', 'other_result'].includes(currentNode)) {
        if (option.includes('Book')) {
          customText = "Great choice! Redirecting you to our appointment booking page...";
          setTimeout(() => { 
            onClose(); // Close the bot
            navigate('/book'); // Use React Router for navigation
          }, 1500);
          nextNode = currentNode;
        } else if (option === 'Back to Issue List') {
          nextNode = 'sick_issue';
        }
      } else if (currentNode === 'diagnosis') {
        nextNode = option === 'Back to Issue List' ? 'sick_issue' : 'diagnosis_selected';
      } else if (currentNode === 'vomiting_duration') {
        nextNode = 'vomiting_vax';
      } else if (currentNode === 'vomiting_vax') {
        nextNode = 'vomiting_suggest';
      } else if (currentNode === 'other_ask') {
        nextNode = option === 'Back to Issue List' ? 'sick_issue' : 'other_result';
      }

      const response = CHAT_FLOW[nextNode];
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: customText || response.text, 
        isBot: true 
      }]);
      setCurrentNode(nextNode);
      setIsTyping(false);
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          className="fixed bottom-24 right-6 w-[400px] max-w-[calc(100vw-40px)] h-[550px] max-h-[calc(100vh-120px)] bg-white rounded-3xl shadow-2xl border border-border-soft flex flex-col z-[60] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-primary px-6 py-5 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <ShieldPlus size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Pettobot</h3>
                <div className="flex items-center gap-1.5 text-[10px] opacity-70 uppercase tracking-wider font-bold">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  Health Assistant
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
            className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/20"
            data-lenis-prevent="true"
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

          {/* Suggestions */}
          <div className="px-6 py-4 flex flex-wrap gap-2 border-t border-border-soft bg-white shrink-0">
            {CHAT_FLOW[currentNode].suggestions.map((option) => (
              <button
                key={option}
                onClick={() => handleAction(option)}
                className="bg-primary/5 hover:bg-primary border border-primary/20 hover:border-primary px-4 py-2 rounded-full text-[13px] font-bold text-primary hover:text-white transition-all active:scale-95 flex items-center gap-2 group"
              >
                {option.includes('Book') && <Calendar size={14} />}
                {option.includes('Back') && <RotateCcw size={14} />}
                {option.includes('Store') && <Store size={14} />}
                {option.includes('Products') && <ShoppingBag size={14} />}
                {option.includes('Vaccination') && <Syringe size={14} />}
                {option.includes('Skin') && <Thermometer size={14} />}
                {option.includes('Diagnosis') && <Activity size={14} />}
                {option === 'Yes' && <Stethoscope size={14} />}
                {option}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
