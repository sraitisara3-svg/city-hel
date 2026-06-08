import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
  Camera, FileText, MapPin, UploadCloud, ChevronRight,
  AlertCircle, HelpCircle, Shield, CheckCircle2,
  Clock, Lightbulb, Construction, Droplet, Flame,
  Eye, Globe
} from 'lucide-react';
import LeafletMap from '../components/LeafletMap';

const translations = {
  fr: {
    title: 'GÉO-SIGNALEMENT CITOYEN',
    subtitle: 'Portail de Maintenance Participative',
    liveAlerts: 'LIVE ALERTS',
    step1: '1. Spécifier l\'Objet',
    step2: '2. Charger un Média',
    step3: '3. Cibler sur la Map',
    tagsTitle: 'Tags de pré-remplissage rapide',
    objetPlaceholder: "Ex: Panne d'éclairage public, Route endommagée...",
    descriptionPlaceholder: "Fournissez un maximum de détails (ex: taille du trou, danger immédiat...)",
    upload: 'Charger une photo',
    submit: 'Soumettre au superviseur',
    recentReports: 'Mes Signalements Récents',
    noReports: "Aucun signalement trouvé.",
    remember: 'Se souvenir de cet email',
    next: 'Suivant',
    back: 'Retour',
    finish: 'Terminer',
    language: 'Français',
  },
  darija: {
    title: 'تَبَلِّيغ مَدْنِي',
    subtitle: 'بوابة صيانة مواطنية',
    liveAlerts: 'إشعارات مباشرة',
    step1: '1. صِف المَشكلة',
    step2: '2. حمِّل صورة',
    step3: '3. حدِّد المكان',
    tagsTitle: 'وسوم سريعة التعبئة',
    objetPlaceholder: 'مثال: عطب الإنارة، حفرة في الطريق...',
    descriptionPlaceholder: 'عطينا تفاصيل (حجم الحفرة، خطورة...)',
    upload: 'حمِّل الصورة',
    submit: 'أرسل للمشرف',
    recentReports: 'بلاغاتي الأخيرة',
    noReports: 'لا توجد بلاغات',
    remember: 'حفظ البريد',
    next: 'التالي',
    back: 'الرجوع',
    finish: 'إنهاء',
    language: 'العربية',
  }
};

function CitizenDashboard({ initialForm = { title: '', description: '' } }) {
  const [lang, setLang] = useState('fr');
  const t = translations[lang];

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [location, setLocation] = useState({ lat: 33.5731, lng: -7.5898 });
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  const fileInputRef = useRef(null);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
  const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90 } } };

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/reports');
      setReports(res.data || []);
    } catch (err) {
      console.error('Fetch reports error', err);
      setReports([]);
    }
  };

  // Simple per-step validation
  const validateStep = () => {
    const e = {};
    if (step === 1) {
      if (!formData.title || !formData.title.trim()) e.title = true;
      if (!formData.description || !formData.description.trim()) e.description = true;
    }
    if (step === 3) {
      if (!location?.lat || !location?.lng) e.location = true;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => { if (validateStep()) setStep(s => Math.min(3, s + 1)); };
  const handleBack = () => setStep(s => Math.max(1, s - 1));

  const handleFileChange = (e) => { if (e.target.files && e.target.files[0]) setFile(e.target.files[0]); };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setLoading(true);
    setSuccessMsg('');
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('lat', location.lat);
      data.append('lng', location.lng);
      if (file) data.append('image', file);

      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/reports', data, {
        headers: { 'Content-Type': 'multipart/form-data', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
      });

      setSuccessMsg('Signalement envoyé');
      setFormData({ title: '', description: '' });
      setFile(null);
      fetchReports();
      setStep(1);
    } catch (err) {
      console.error('Submit error', err);
      setSuccessMsg('Erreur lors de l\'envoi');
    } finally { setLoading(false); }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative py-8 px-4 sm:px-6 max-w-7xl mx-auto min-h-screen text-slate-200 overflow-hidden">

      {/* Neon background glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-8 left-[-8%] w-[520px] h-[520px] bg-[#38bdf8]/6 rounded-full blur-[160px]"></div>
        <div className="absolute bottom-6 right-[-6%] w-[420px] h-[420px] bg-[#ffc107]/6 rounded-full blur-[120px]"></div>
      </div>

      {/* Header */}
      <motion.div variants={itemVariants} className="relative z-10 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-[#ffc107] text-[10px] font-mono tracking-[0.2em] uppercase mb-1">
            <AlertCircle size={14} /> {t.subtitle}
          </div>
          <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">{t.title}</h1>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setLang(l => l === 'fr' ? 'darija' : 'fr')} className="flex items-center gap-2 bg-[#0b0e14]/60 border border-white/5 px-3 py-2 rounded-md text-sm text-slate-300 hover:text-white">
            <Globe size={16} /> {lang === 'fr' ? 'العربية' : 'Français'}
          </button>
        </div>
      </motion.div>

      {/* Hero / Accueil Section */}
      <motion.section variants={itemVariants} className="relative z-10 mb-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0e1626]/80 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(255,193,7,0.16),transparent_28%)] pointer-events-none"></div>
        <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/20 bg-[#38bdf8]/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] font-bold text-[#38bdf8]">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8] animate-pulse"></span>
              CityHelp Premium
            </span>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Tableau de bord Citoyen</p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">Signalez les incidents urbains avec rapidité et transparence</h2>
              <p className="max-w-2xl text-slate-400 text-sm md:text-base leading-relaxed">Un espace sécurisé pour signaler facilement, suivre vos dossiers et faire vivre votre ville. Support bilingue intégré, suivi des signalements en temps réel et carte intelligente.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div variants={itemVariants} className="rounded-3xl border border-white/10 bg-[#081229]/90 p-4 shadow-[0_20px_60px_rgba(8,16,32,0.35)]">
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-2">Taux d'intervention</p>
                <p className="text-3xl font-black text-[#38bdf8]">92%</p>
              </motion.div>
              <motion.div variants={itemVariants} className="rounded-3xl border border-white/10 bg-[#081229]/90 p-4 shadow-[0_20px_60px_rgba(8,16,32,0.35)]">
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-2">Rapports actifs</p>
                <p className="text-3xl font-black text-[#ffc107]">1,420</p>
              </motion.div>
            </div>
          </div>

          <motion.div variants={itemVariants} className="relative rounded-[2rem] border border-white/10 bg-[#020617]/75 p-4 shadow-2xl overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#38bdf8]/20 to-transparent"></div>
            <div className="absolute right-0 top-16 h-28 w-28 rounded-full bg-[#38bdf8]/20 blur-3xl"></div>
            <div className="p-5 rounded-[1.75rem] border border-white/5 bg-gradient-to-br from-[#08101d] via-[#0c1321] to-[#07101a] shadow-inner overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Vue projet</p>
                  <h3 className="text-xl font-black text-white">Carte de signalements</h3>
                </div>
                <div className="grid place-items-center h-11 w-11 rounded-2xl bg-[#0b1220] border border-white/10 text-[#38bdf8]">
                  <MapPin size={18} />
                </div>
              </div>
              <div className="relative h-[220px] rounded-[1.75rem] bg-[#08101e] overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,193,7,0.14),transparent_35%)]"></div>
                <div className="absolute top-6 left-6 w-32 h-24 rounded-3xl border border-white/10 bg-[#0d1726]/90"></div>
                <div className="absolute right-8 top-16 h-20 w-20 rounded-full bg-[#38bdf8]/20 blur-2xl"></div>
                <div className="absolute bottom-6 left-10 h-14 w-[110px] rounded-3xl border border-[#38bdf8]/20 bg-[#0a121d]/90"></div>
                <div className="absolute bottom-10 right-8 text-[10px] uppercase tracking-[0.3em] text-slate-500">Aperçu du réseau</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Live Alerts Marquee */}
      <motion.div variants={itemVariants} className="mb-6 relative z-10">
        <div className="bg-[#161b22] border border-white/5 rounded-sm p-3 flex items-center gap-4 shadow-md overflow-hidden">
          <div className="px-3 py-1 bg-[#ffc107]/10 border border-[#ffc107]/20 rounded-sm">
            <span className="text-[10px] font-black uppercase text-[#ffc107]">{t.liveAlerts}</span>
          </div>
          <div className="overflow-hidden w-full">
            <motion.div animate={{ x: ['100%', '-100%'] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="whitespace-nowrap text-xs text-slate-300">
              ● Intervention: Fuite d'eau à Bd Zerktouni — équipe en route. &nbsp;&nbsp; ● Chantier non sécurisé signalé près de L'Oasis. &nbsp;&nbsp; ● Éclairage public réparé à Aïn Diab.
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Multi-step form container */}
      <motion.div variants={itemVariants} className="bg-[#161b22]/90 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-xl shadow-2xl relative z-10 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0b0e14] border border-white/10 flex items-center justify-center text-[#38bdf8]">{step}</div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest">Étape {step} / 3</p>
              <h3 className="text-lg font-black text-white">{step === 1 ? t.step1 : step === 2 ? t.step2 : t.step3}</h3>
            </div>
          </div>

          <div className="text-sm text-slate-400">{t.language}: {lang === 'fr' ? 'Français' : 'العربية'}</div>
        </div>

        {/* STEP CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-6">
            {step === 1 && (
              <motion.div variants={itemVariants} className="space-y-4">
                <label className="text-xs font-bold uppercase text-slate-400">{t.tagsTitle}</label>
                <div className="flex flex-wrap gap-2">
                  {[{label:'Éclairage Public',icon:Lightbulb},{label:'Voirie',icon:Construction},{label:'Fuite d\'eau',icon:Droplet},{label:'Déchets',icon:Flame}].map((cat,i)=> (
                    <button key={i} type="button" onClick={()=> setFormData(fd=>({...fd, title: `Panne : ${cat.label}`}))} className="px-3 py-1 bg-[#0b0e14] border border-white/10 rounded-md text-xs text-slate-300 hover:bg-[#38bdf8] hover:text-black">{cat.label}</button>
                  ))}
                </div>

                <div className="mt-4">
                  <label className="text-[11px] font-bold text-slate-400 uppercase mb-2 block">Objet</label>
                  <input value={formData.title} onChange={(e)=> setFormData({...formData, title: e.target.value})} placeholder={t.objetPlaceholder} className={`w-full bg-[#0b0e14] border ${errors.title ? 'border-red-500' : 'border-white/10'} p-3 rounded-md text-sm text-white`} />
                  {errors.title && <p className="text-red-400 text-xs mt-2">Champ requis</p>}
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase mb-2 block">{lang==='fr'?'Description':'الوصف'}</label>
                  <textarea value={formData.description} onChange={(e)=> setFormData({...formData, description: e.target.value})} rows={5} placeholder={t.descriptionPlaceholder} className={`w-full bg-[#0b0e14] border ${errors.description ? 'border-red-500' : 'border-white/10'} p-3 rounded-md text-sm text-white resize-none`} />
                  {errors.description && <p className="text-red-400 text-xs mt-2">Champ requis</p>}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div variants={itemVariants} className="space-y-4">
                <label className="text-[11px] font-bold text-slate-400 uppercase mb-2 block">{t.upload}</label>
                <div className={`border-dashed border p-4 rounded-md ${file ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/10 bg-transparent'}`}>
                  <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#0b0e14] rounded-md"><Camera size={20} className="text-slate-300" /></div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-300">{file?.name || 'Aucune image sélectionnée'}</p>
                      <div className="mt-3 flex gap-2">
                        <button onClick={()=> fileInputRef.current?.click()} className="px-3 py-2 bg-[#38bdf8] text-black rounded-md text-sm">Choisir</button>
                        {file && <button onClick={()=> setFile(null)} className="px-3 py-2 bg-[#ef4444] text-white rounded-md text-sm">Supprimer</button>}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div variants={itemVariants} className="space-y-4">
                <label className="text-[11px] font-bold text-slate-400 uppercase mb-2 block">{t.step3}</label>
                <div className={`p-2 border rounded-md ${errors.location ? 'border-red-500' : 'border-white/10'}`}>
                  <LeafletMap height="300px" center={[location.lat, location.lng]} zoom={13} interactive={true} selectedLocation={location} onLocationSelect={(c)=> setLocation({lat:c.lat,lng:c.lng})} />
                </div>
                {errors.location && <p className="text-red-400 text-xs">Veuillez définir l'emplacement</p>}

                <div className="mt-3 bg-[#0b0e14]/60 border border-white/5 p-3 rounded-md text-sm">
                  <strong className="text-white">Revue:</strong>
                  <p className="text-slate-300 text-sm">{formData.title || '—'}</p>
                  <p className="text-slate-300 text-sm truncate">{formData.description || '—'}</p>
                  <p className="text-slate-300 text-sm">GPS: {location?.lat?.toFixed(5) || '—'}, {location?.lng?.toFixed(5) || '—'}</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right column: actions & recent */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <div className="p-4 bg-[#0b0e14] border border-white/5 rounded-md">
              <p className="text-sm text-slate-300">{lang==='fr'?'Prêt à envoyer votre signalement en quelques clics.':'جاهز لإرسال البلاغ.'}</p>
              <div className="mt-4 flex gap-2">
                {step > 1 && <button onClick={handleBack} className="px-4 py-2 bg-[#111827] border border-white/5 rounded-md">{t.back}</button>}
                {step < 3 && <button onClick={handleNext} className="px-4 py-2 bg-[#38bdf8] text-black rounded-md">{t.next}</button>}
                {step === 3 && <button onClick={handleSubmit} disabled={loading} className="px-4 py-2 bg-gradient-to-r from-[#ffc107] to-amber-400 text-[#0b0e14] font-black rounded-md">{loading? '...' : t.finish}</button>}
              </div>
              {successMsg && <p className="text-emerald-400 text-sm mt-3">{successMsg}</p>}
            </div>

            <div className="p-4 bg-[#161b22]/80 border border-white/5 rounded-md flex-1 overflow-auto">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">{t.recentReports}</h4>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="text-xs text-slate-500 uppercase">
                      <th className="py-2">ID</th>
                      <th>Objet</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports?.length > 0 ? reports.map((r) => (
                      <tr key={r?._id} className="border-t border-white/5 hover:bg-[#0b0e14]/40">
                        <td className="py-2 text-xs text-slate-400">{r?._id?.substring(0,8)}</td>
                        <td className="py-2 text-white">{r?.title || r?.description || '—'}</td>
                        <td className="py-2 text-slate-400">{r?.status || 'En attente'}</td>
                        <td className="py-2 text-slate-400">{r?.createdAt ? new Date(r.createdAt).toLocaleString() : '—'}</td>
                      </tr>
                    )) : (
                      <tr><td colSpan={4} className="py-6 text-center text-slate-500">{t.noReports}</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Footer cards */}
      <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-4 relative z-10">
        <div className="bg-[#1a212d] border border-white/10 p-4 rounded-md">
          <div className="flex items-center gap-2 text-[#ffc107] font-bold text-xs uppercase tracking-wider mb-2"><Shield size={16}/> Confidentialité</div>
          <p className="text-[12px] text-slate-400">Vos données sont traitées en respectant la vie privée et la sécurité.</p>
        </div>
        <div className="bg-[#1a212d] border border-white/10 p-4 rounded-md">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider mb-2"><Clock size={16}/> Dispatch</div>
          <p className="text-[12px] text-slate-400">Alerte poussée aux équipes locales pour intervention rapide.</p>
        </div>
        <div className="bg-[#1a212d] border border-white/10 p-4 rounded-md">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2"><CheckCircle2 size={16}/> Archivage</div>
          <p className="text-[12px] text-slate-400">Chaque dossier est conservé pour audit et traçabilité.</p>
        </div>
      </motion.div>

    </motion.div>
  );
}

export default CitizenDashboard;
