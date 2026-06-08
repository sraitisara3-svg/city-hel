import React from 'react';
import { MapPin, HelpCircle, Zap, Trash2, Droplet, Info } from 'lucide-react';

// ============================================================================
// SECTION 1 : HERO SECTION (AVEC STATE ROUTING & COMPOSANTS GLOW)
// ============================================================================
const HeroSection = ({ setView }) => {
  return (
    <section className="relative h-[85vh] overflow-hidden flex items-center justify-center bg-[#070a10]">
      
      {/* 🌌 الخلفية عبارة عن صورة واضحة وممتازة متناسقة مع الألوان */}
      <img
        src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop"
        alt="City Background"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 pointer-events-none"
      />

      {/* 🖤 الـ Overlay باش يهرس الضوء المجهد ويخلي الكلمات تقرا */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070a10]/10 via-[#0d1117]/70 to-[#0d1117] z-10 pointer-events-none"></div>

      {/* ✨ الـ Glow الأزرق المشع الخفيف فـ الخلفية */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] z-20 pointer-events-none"></div>

      {/* 📝 Content */}
      <div className="relative z-30 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight select-none">
          Rendez votre ville <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.4)]">meilleure...</span>
        </h1>
        
        <p className="text-sm md:text-lg text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-normal">
          Signalez les incidents de votre quartier en quelques clics et contribuez à l'amélioration continue de votre communauté. Ensemble, créons une ville plus saine et plus agréable.
        </p>

        {/* 🔘 الأزرار الإحترافية الكبيرة */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto items-center justify-center">
          
          {/* SIGNALEMENT */}
          <button 
            onClick={() => setView('form')} 
            className="group relative flex items-center gap-4 bg-[#111622]/40 backdrop-blur-md border border-cyan-500/30 hover:border-cyan-400 p-5 rounded-2xl text-left transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:-translate-y-1 cursor-pointer w-full"
          >
            <div className="p-3.5 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-all">
              <MapPin size={24} className="animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white tracking-wide uppercase group-hover:text-cyan-400 transition-colors">SIGNALEMENT D'INCIDENT</h3>
              <p className="text-xs text-slate-400 font-light mt-0.5">Signaler un incident</p>
            </div>
          </button>

          {/* SUPPORT */}
          <button 
            onClick={() => setView('support')} 
            className="group relative flex items-center gap-4 bg-[#111622]/40 backdrop-blur-md border border-blue-500/30 hover:border-blue-400 p-5 rounded-2xl text-left transition-all duration-300 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)] hover:-translate-y-1 cursor-pointer w-full"
          >
            <div className="p-3.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-all">
              <HelpCircle size={24} />
            </div>
            <div>
              <h3 className="text-sm font-black text-white tracking-wide uppercase group-hover:text-blue-400 transition-colors">SUPPORT TECHNIQUE & AIDE</h3>
              <p className="text-xs text-slate-400 font-light mt-0.5">Voir les statistiques</p>
            </div>
          </button>

        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 2 : À PROPOS (MODIFIÉE AVEC L'IMAGE RETOUCHÉE)
// ============================================================================
const AboutSection = () => {
  const categories = [
    { icon: <Zap className="w-6 h-6 text-cyan-400" />, title: 'Éclairage Public', desc: 'Alertez sur les lampadaires défaillants.' },
    { icon: <MapPin className="w-6 h-6 text-cyan-400" />, title: 'Voirie / Routes', desc: 'Signalez les nids-de-poule et obstacles.' },
    { icon: <Trash2 className="w-6 h-6 text-cyan-400" />, title: 'Déchets / Propreté', desc: 'Signalez les accumulations de déchets.' },
    { icon: <Droplet className="w-6 h-6 text-cyan-400" />, title: 'Eau & Assainissement', desc: 'Signalez les fuites d\'eau ou d\'égouts.' },
  ];

  return (
    <section className="bg-[#0b0f17] py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* هاد الـ Grid كيجمع الصورة والنص */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-center">
          
          {/* الصورة ديال كازا */}
          <div className="relative w-full h-[300px] overflow-hidden rounded-2xl border border-slate-800 shadow-[0_0_20px_rgba(6,182,212,0.05)]">
            <img 
              src="https://images.unsplash.com/photo-1541417904950-b855846fe074?q=80&w=1200&auto=format&fit=crop" 
              alt="Casablanca City" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-[#0b0f17]/40"></div>
          </div>

          {/* النص */}
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">À propos de CityHelp</h2>
            <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed">
              CityHelp est une plateforme collaborative dédiée au traitement des incidents citoyens. Nous centralisons les transmissions à la municipalité pour un suivi transparent.
            </p>
          </div>
        </div>

        {/* الكروت */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div key={i} className="bg-[#111622]/40 border border-slate-800/60 rounded-2xl p-6 flex flex-col items-center text-center group hover:border-cyan-500/20 transition-all">
              <div className="mb-4 p-3 rounded-xl bg-[#0b0f17] border border-slate-800">{cat.icon}</div>
              <h4 className="text-sm font-bold text-white mb-1">{cat.title}</h4>
              <p className="text-slate-500 text-xs font-light">{cat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 3 : COMMENT ÇA MARCHE ?
// ============================================================================
const HowItWorksSection = () => {
  const steps = [
    { num: '01', title: 'Localisation', desc: 'Sélectionnez le lieu précis de l\'incident sur OpenStreetMap.' },
    { num: '02', title: 'Traitement', desc: 'Votre réclamation est enregistrée instantanément dans MongoDB.' },
    { num: '03', title: 'Résolution', desc: 'Le statut change une fois le problème résolu par la commune.' },
  ];

  return (
    <section className="bg-[#070a10] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white text-center mb-16">Comment ça marche ?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="bg-[#0b0f17]/40 border border-slate-800/40 rounded-2xl p-8 flex flex-col items-center text-center group hover:border-cyan-500/20 transition-all">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(34,211,238,0.3)] text-[#070a10] font-black text-sm">
                {step.num}
              </div>
              <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
              <p className="text-slate-400 text-xs font-light leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// FOOTER
// ============================================================================
const Footer = ({ setView }) => {
  return (
    <footer className="bg-[#070a10] text-slate-500 py-10 px-6 border-t border-slate-900">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-base font-black text-white tracking-wider">CITYHELP</h3>
          <p className="text-[11px] text-slate-500 font-light">MERN Stack & Power BI Platform</p>
        </div>
        <div className="flex gap-6 text-xs">
          <button onClick={() => setView('accueil')} className="hover:text-cyan-400 transition-colors">Accueil</button>
          <button onClick={() => setView('form')} className="hover:text-cyan-400 transition-colors">Signalement</button>
          <button onClick={() => setView('support')} className="hover:text-cyan-400 transition-colors">Support</button>
        </div>
        <p className="text-[11px] text-slate-600">© 2026 CityHelp. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

// ============================================================================
// COMPOSANT PRINCIPAL
// ============================================================================
const Accueil = ({ setView }) => {
  return (
    <div className="bg-[#070a10] min-h-screen text-white font-sans antialiased selection:bg-cyan-500 selection:text-[#070a10]">
      <HeroSection setView={setView} />
      <AboutSection />
      <HowItWorksSection />
      <Footer setView={setView} />
    </div>
  );
};

export default Accueil;