import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

function CityChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Bonjour ! Je suis l'assistant virtuel de CityHelp. Comment puis-je vous aider aujourd'hui à déposer ou suivre un signalement ?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => { 
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); 
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Ajouter le message de l'utilisateur
    setMessages(prev => [...prev, { id: Date.now(), text: input, sender: 'user' }]);
    const userQuery = input.toLowerCase();
    setInput('');

    // Simulation de la réponse automatique du Bot après 1 seconde
    setTimeout(() => {
      let botResponse = "J'ai bien reçu votre demande. Notre équipe technique va analyser vos données et vous orienter dans les plus brefs délais.";
      
      // Logique simple de détection de mots-clés
      if (userQuery.includes('signalement') || userQuery.includes('signaler') || userQuery.includes('incident') || userQuery.includes('problème')) {
        botResponse = "Pour soumettre un nouveau signalement, cliquez sur l'onglet 'Signalement' dans la barre de navigation supérieure, puis localisez précisément l'incident sur la carte interactive.";
      } else if (userQuery.includes('suivi') || userQuery.includes('dashboard') || userQuery.includes('statut')) {
        botResponse = "Vous pouvez suivre l'avancement et le statut de vos dossiers directement depuis votre console 'Dashboard' personnelle.";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      {/* Bouton d'ouverture / fermeture */}
      <motion.button 
        whileHover={{ scale: 1.05 }} 
        whileTap={{ scale: 0.95 }} 
        onClick={() => setIsOpen(!isOpen)} 
        className="p-4 bg-[#ffc107] text-[#0b0e14] rounded-full shadow-[0_0_20px_rgba(255,193,7,0.4)] flex items-center justify-center"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
      </motion.button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 50, scale: 0.95 }} 
            className="absolute bottom-16 right-0 w-[360px] h-[480px] bg-[#161b22] border border-white/10 rounded-sm flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header du Chatbot */}
            <div className="p-4 bg-[#0b0e14] border-b border-white/5 flex items-center gap-3">
              <Bot size={16} className="text-[#ffc107]" />
              <div>
                <h3 className="text-xs font-bold text-white uppercase">City Support AI</h3>
                <p className="text-[8px] text-emerald-400 font-mono">En ligne</p>
              </div>
            </div>
            
            {/* Zone des messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0b0e14]/40">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
                  <div className={`p-3 text-xs rounded-sm leading-relaxed ${msg.sender === 'user' ? 'bg-[#ffc107] text-[#0b0e14] font-semibold' : 'bg-[#161b22] text-slate-200 border border-white/5'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Formulaire d'envoi */}
            <form onSubmit={handleSend} className="p-3 bg-[#0b0e14] border-t border-white/5 flex gap-2">
              <input 
                type="text" 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                placeholder="Écrivez votre message ici..." 
                className="flex-1 bg-[#161b22] border border-white/5 p-2.5 rounded-sm text-xs text-white outline-none placeholder:text-slate-500 focus:border-[#ffc107]/50 transition-colors" 
              />
              <button 
                type="submit" 
                className="p-2.5 bg-[#ffc107] text-[#0b0e14] rounded-sm hover:bg-[#e0a800] transition-colors"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CityChatbot;