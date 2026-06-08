import React, { useState } from 'react';
import { Send, User, ChevronRight } from 'lucide-react';

export default function SupportMessage({ userRole }) {
  // هاد الـ State هو اللي كيمثل الـ "Database" حالياً
  const [messages, setMessages] = useState([
    { id: 1, sender: 'admin', senderName: 'Admin CityHelp', text: 'Bienvenue sur CityHelp. Comment puis-je vous aider ?' }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  // هاد الدالة كتاخد سمية المستخدم من localStorage اللي دخل بيها
  const currentUserName = localStorage.getItem('userName') || 'Citoyen';

  // استخراج قائمة المستخدمين اللي صيفطو ميساجات (باش الـ Admin يشوفهم)
  const usersList = [...new Set(messages.map(m => m.senderName))].filter(n => n !== 'Admin CityHelp');

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msgObj = {
      id: Date.now(),
      sender: userRole,
      senderName: currentUserName,
      text: newMessage
    };

    setMessages([...messages, msgObj]);
    setNewMessage('');
  };

  return (
    <div className="flex max-w-5xl mx-auto h-[600px] bg-[#0b0e14] rounded-2xl border border-white/10 overflow-hidden">
      {/* 1. قائمة المحادثات (للـ Admin فقط) */}
      {userRole === 'admin' && (
        <div className="w-1/3 border-r border-white/10 bg-[#111622] overflow-y-auto">
          <div className="p-4 font-bold text-white border-b border-white/10">Conversations</div>
          {usersList.map((name, i) => (
            <div key={i} onClick={() => setSelectedUser(name)} className={`p-4 cursor-pointer hover:bg-white/5 ${selectedUser === name ? 'bg-cyan-500/10' : ''}`}>
              <div className="flex items-center gap-3"><User className="text-cyan-400" size={20} /> <span className="text-sm font-bold text-white">{name}</span></div>
            </div>
          ))}
        </div>
      )}

      {/* 2. منطقة الشات */}
      <div className={`flex flex-col ${userRole === 'admin' ? 'w-2/3' : 'w-full'}`}>
        <div className="p-4 border-b border-white/10 text-cyan-400 font-bold">
          {userRole === 'admin' ? (selectedUser || 'Sélectionnez un user') : 'Chat avec Admin'}
        </div>

        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
          {messages.filter(m => userRole !== 'admin' || !selectedUser || m.senderName === selectedUser || m.sender === 'admin').map(m => (
            <div key={m.id} className={`flex flex-col ${m.sender === userRole ? 'items-end' : 'items-start'}`}>
              <span className="text-[10px] text-slate-500">{m.senderName}</span>
              <div className={`p-3 rounded-xl text-sm ${m.sender === userRole ? 'bg-cyan-600' : 'bg-slate-800'}`}>{m.text}</div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-white/10 flex gap-2">
          <input value={newMessage} onChange={(e) => setNewMessage(e.target.value)} className="flex-1 bg-[#070a10] p-2 rounded text-white" placeholder="Message..." />
          <button className="bg-cyan-500 p-2 rounded text-black"><Send size={18} /></button>
        </form>
      </div>
    </div>
  );
}