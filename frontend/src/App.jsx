import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Accueil from './pages/Accueil';
import CitizenDashboard from './pages/CitizenDashboard';
import SignalementForm from './pages/SignalementForm';
import SupportMessage from './pages/SupportMessage';
import Dashboard from './pages/Dashboard';
import Login from './components/Login'; 
import CityChatbot from './components/CityChatbot';
import { ShieldCheck, LogOut, LayoutDashboard, FileText, Home, MessageSquare } from 'lucide-react';

function App() {
  const [view, setView] = useState('accueil');
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [userRole, setUserRole] = useState(localStorage.getItem('role') || 'user');

  const onLoginSuccess = (receivedToken, role) => {
    setToken(receivedToken);
    setUserRole(role);
    localStorage.setItem('token', receivedToken);
    localStorage.setItem('role', role);
    setView(role === 'admin' ? 'dashboard' : 'accueil');
  };

  const handleLogout = () => {
    setToken(null);
    setUserRole('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setView('accueil');
  };

  return (
    <div className="min-h-screen bg-[#070a10] text-[#f1f5f9] font-sans antialiased selection:bg-cyan-500 selection:text-[#070a10]">
      
      <nav className="sticky top-0 z-50 bg-[#070a10]/60 backdrop-blur-xl border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setView('accueil')}>
          <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
            <ShieldCheck size={20} />
          </div>
          <span className="text-base font-black uppercase text-white">CityHelp</span>
        </div>

        <div className="flex items-center gap-2 p-1 bg-[#111622]/40 border border-slate-800/50 rounded-2xl">
          <button onClick={() => setView('accueil')} className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase flex items-center gap-2 ${view === 'accueil' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'}`}><Home size={13} /> Accueil</button>
          <button onClick={() => setView('form')} className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase flex items-center gap-2 ${view === 'form' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'}`}><FileText size={13} /> Signalement</button>
          
          {/* هنا الشرط اللي بغيتي: الزر كيبان فقط للـ Admin */}
          {userRole === 'admin' && (
            <button onClick={() => setView('dashboard')} className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase flex items-center gap-2 ${view === 'dashboard' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'}`}><LayoutDashboard size={13} /> Console</button>
          )}

          <button onClick={() => setView('support')} className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase flex items-center gap-2 ${view === 'support' ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400'}`}><MessageSquare size={13} /> Support</button>
        </div>

        <div>
          {!token ? (
            <button onClick={() => setView('login')} className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-[#070a10] font-black rounded-xl uppercase text-[10px]">Connexion</button>
          ) : (
            <button onClick={handleLogout} className="p-2.5 bg-red-500/10 text-red-400 rounded-xl"><LogOut size={15} /></button>
          )}
        </div>
      </nav>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {view === 'accueil' && <Accueil key="accueil" setView={setView} />}
          {view === 'citizen' && <CitizenDashboard key="citizen" setView={setView} />}
          {view === 'form' && <SignalementForm key="form" token={token} setView={setView} />}
          {/* هنا مررنا userRole للـ Support */}
          {view === 'support' && <SupportMessage key="support" userRole={userRole} setView={setView} />}
          {/* هنا الحماية للـ Dashboard */}
          {view === 'dashboard' && userRole === 'admin' && <Dashboard key="dashboard" token={token} role={userRole} setView={setView} />}
          {view === 'login' && <Login key="login" setToken={onLoginSuccess} />}
        </AnimatePresence>
      </main>

      <CityChatbot />
    </div>
  );
}

export default App;