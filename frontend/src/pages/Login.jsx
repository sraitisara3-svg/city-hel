import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react';

function Login({ setToken }) {
  const [activeTab, setActiveTab] = useState('connexion');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleAction = (e) => {
    e.preventDefault();
    setError('');

    // 1. منطق الـ Admin (ثابت)
    if (email === 'admin@cityhelp.com' && password === 'admin123') {
      setToken('mock-token-admin', 'admin', 'Admin CityHelp');
      return;
    }

    if (activeTab === 'creation') {
      // منطق إنشاء حساب: نحفظه في localStorage كـ "Database"
      if (email && password.length >= 6 && name) {
        localStorage.setItem(email, JSON.stringify({ password, name, role: 'user' }));
        alert("Compte créé avec succès ! Veuillez vous connecter.");
        setActiveTab('connexion');
      } else {
        setError('Veuillez remplir tous les champs (Mot de passe min 6 caractères)');
      }
    } else {
      // منطق تسجيل الدخول: نتحقق من localStorage
      const userData = JSON.parse(localStorage.getItem(email));
      if (userData && userData.password === password) {
        setToken('mock-token-user', userData.role, userData.name);
      } else {
        setError('Email ou mot de passe incorrect');
      }
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-[#161b22] p-8 rounded-2xl border border-white/10 shadow-2xl mt-10">
      <div className="flex mb-8 border-b border-white/10">
        <button 
          onClick={() => { setActiveTab('connexion'); setError(''); }} 
          className={`flex-1 py-3 text-[10px] font-black uppercase ${activeTab === 'connexion' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-500'}`}
        >Connexion</button>
        <button 
          onClick={() => { setActiveTab('creation'); setError(''); }} 
          className={`flex-1 py-3 text-[10px] font-black uppercase ${activeTab === 'creation' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-500'}`}
        >Créer un compte</button>
      </div>

      {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded">{error}</div>}

      <form onSubmit={handleAction} className="space-y-5">
        {activeTab === 'creation' && (
          <div>
            <label className="text-[10px] uppercase text-slate-400 font-bold mb-2 block">Nom complet</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-500" size={16} />
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#0b0e14] border border-white/10 p-3 pl-10 rounded text-sm text-white focus:border-cyan-500 outline-none" placeholder="Ex: Ahmed Alami" />
            </div>
          </div>
        )}

        <div>
          <label className="text-[10px] uppercase text-slate-400 font-bold mb-2 block">Adresse Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-500" size={16} />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#0b0e14] border border-white/10 p-3 pl-10 rounded text-sm text-white focus:border-cyan-500 outline-none" placeholder="exemple@cityhelp.com" />
          </div>
        </div>

        <div>
          <label className="text-[10px] uppercase text-slate-400 font-bold mb-2 block">Mot de Passe</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
            <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-[#0b0e14] border border-white/10 p-3 pl-10 pr-10 rounded text-sm text-white focus:border-cyan-500 outline-none" placeholder="••••••" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-slate-500 hover:text-white">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-black rounded-xl transition mt-4">
          {activeTab === 'connexion' ? 'SE CONNECTER' : 'CRÉER LE COMPTE'}
        </button>
      </form>
    </div>
  );
}

export default Login;