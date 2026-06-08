import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react';

function Login({ setToken }) {
  const [activeTab, setActiveTab] = useState('connexion');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleAction = async (e) => {
    e.preventDefault();
    setError('');

    // تحديد المسار بناءً على الحالة (تسجيل دخول أو إنشاء حساب)
    const url = activeTab === 'connexion' 
      ? 'http://localhost:5000/api/auth/login' 
      : 'http://localhost:5000/api/auth/register';

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // نجاح العملية: تمرير البيانات لـ App.js
        setToken(data.token, data.role, data.email);
      } else {
        // عرض الخطأ القادم من السيرفر (MongoDB)
        setError(data.message || 'Identifiants incorrects');
      }
    } catch (err) {
      setError('Impossible de se connecter au serveur. Vérifiez qu\'il est démarré.');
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
        <div>
          <label className="text-[10px] uppercase text-slate-400 font-bold mb-2 block">Adresse Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-500" size={16} />
            <input 
              type="email" 
              required
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full bg-[#0b0e14] border border-white/10 p-3 pl-10 rounded text-sm text-white focus:border-cyan-500 outline-none" 
              placeholder="exemple@cityhelp.com" 
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] uppercase text-slate-400 font-bold mb-2 block">Mot de Passe</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
            <input 
              type={showPassword ? "text" : "password"} 
              required
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full bg-[#0b0e14] border border-white/10 p-3 pl-10 pr-10 rounded text-sm text-white focus:border-cyan-500 outline-none" 
              placeholder="••••••" 
            />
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