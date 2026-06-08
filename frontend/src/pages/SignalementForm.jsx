import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lightbulb, Construction, Droplet, Trash2,
  UploadCloud, CheckCircle2, ChevronRight
} from 'lucide-react';
import LeafletMap from '../components/LeafletMap';

export default function SignalementForm() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState(null);
  const [location, setLocation] = useState({ lat: 33.5731, lng: -7.5898 });
  const [files, setFiles] = useState([]);
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef(null);

  const categories = [
    { key: 'eclairage', label: "Éclairage Public", icon: Lightbulb },
    { key: 'voirie', label: "Voirie / Routes", icon: Construction },
    { key: 'dechets', label: "Déchets / Propreté", icon: Trash2 },
    { key: 'eau', label: "Eau & Assainissement", icon: Droplet }
  ];

  const onFiles = (incoming) => {
    const list = Array.from(incoming);
    setFiles((prev) => [...prev, ...list].slice(0, 6));
  };

  const handleSearch = async () => {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(searchQuery)}`);
    const json = await res.json();
    if (json.length > 0) setLocation({ lat: parseFloat(json[0].lat), lng: parseFloat(json[0].lon) });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const formData = new FormData();
    formData.append('title', category?.label || 'Sans titre');
    formData.append('category', category?.key || 'autre');
    formData.append('userEmail', 'citoyen@cityhelp.ma');
    formData.append('status', 'En attente');
    formData.append('description', description);
    formData.append('lat', String(location.lat));
    formData.append('lng', String(location.lng));

    const selectedFiles = fileInputRef.current?.files ? Array.from(fileInputRef.current.files) : files;
    selectedFiles.forEach((file) => {
      formData.append('images', file, file.name);
    });

    try {
      const res = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        body: formData
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        const error = await res.text();
        console.error('Upload failed', res.status, error);
        alert('Erreur serveur lors de l’envoi du signalement.');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur serveur');
    } finally {
      setSubmitting(false);
    }
  };

  const stepBubble = (n, label) => (
    <div className="flex items-center gap-3">
      <motion.div animate={{ backgroundColor: step === n ? '#38bdf8' : 'transparent' }} className="w-9 h-9 rounded-full border flex items-center justify-center">
        <span className="text-xs font-black">{n}</span>
      </motion.div>
      <div className="text-xs text-slate-400 hidden sm:block">{label}</div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-4xl bg-[#0b0e14]/60 border border-white/6 rounded-2xl p-6 shadow-2xl">
        <div className="mb-6 flex justify-between">
          <div className="flex gap-4">{stepBubble(1, 'Type')} {stepBubble(2, 'Localisation')} {stepBubble(3, 'Description')}</div>
        </div>

        {!success ? (
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="s1" className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {categories.map(c => (
                  <button key={c.key} onClick={() => { setCategory(c); setStep(2); }} className="p-5 border border-white/6 rounded-lg flex flex-col items-center gap-3 hover:border-blue-400">
                    <c.icon size={22} className="text-[#38bdf8]" /> {c.label}
                  </button>
                ))}
              </motion.div>
            )}

            {step === 2 && (
  <motion.div 
    key="s2" 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
    className="space-y-6"
  >
    <h2 className="text-xl font-bold text-center text-white">Localisation</h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* جهة الخريطة (اليسار) */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <input 
            className="flex-1 bg-[#0b0e14] border border-white/10 p-2 rounded text-sm text-white"
            placeholder="Rechercher une adresse..." 
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button onClick={handleSearch} className="px-4 bg-blue-600 rounded text-sm font-bold">OK</button>
        </div>
        <div className="h-[300px] rounded-lg overflow-hidden border border-white/10 shadow-lg">
          <LeafletMap 
            interactive={true} 
            onLocationSelect={setLocation} 
            center={[location.lat, location.lng]} 
          />
        </div>
      </div>

      {/* جهة الصور (اليمين) */}
      <div className="space-y-3">
        <div 
          onClick={() => fileInputRef.current.click()}
          className="h-[300px] border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-500/5 transition"
        >
          <UploadCloud size={48} className="text-slate-400 mb-4" />
          <p className="text-sm text-slate-300 font-bold">UploadCloud</p>
          <p className="text-xs text-slate-500 px-4 text-center mt-2">Glissez-déposez ou cliquez pour ajouter des photos (Jusqu'à 6 fichiers)</p>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" multiple onChange={(e) => onFiles(e.target.files)} />
        </div>
        
        {/* عرض الصور المختارة */}
        <div className="grid grid-cols-4 gap-2">
          {files.map((f, i) => (
            <div key={i} className="h-16 bg-white/5 rounded border border-white/10 flex items-center justify-center text-[10px] text-slate-400 p-1 truncate">
              {f.name}
            </div>
          ))}
        </div>
      </div>

    </div>

    {/* أزرار التنقل */}
    <div className="flex justify-between pt-4">
      <button onClick={() => setStep(1)} className="px-6 py-2 bg-white/10 rounded-lg text-white font-bold">Retour</button>
      <button onClick={() => setStep(3)} className="px-6 py-2 bg-blue-600 rounded-lg text-white font-bold">Suivant</button>
    </div>
  </motion.div>
)}
            {step === 3 && (
              <motion.div key="s3" className="space-y-4">
                <textarea className="w-full bg-black p-3 rounded" rows={5} placeholder="Décrivez le problème..." onChange={(e) => setDescription(e.target.value)} />
                <div className="flex justify-between">
                  <button onClick={() => setStep(2)} className="p-2 bg-white/10 rounded">Retour</button>
                  <button onClick={handleSubmit} disabled={submitting} className="px-6 py-2 bg-amber-400 rounded font-black text-black">
                    {submitting ? 'Envoi...' : 'Soumettre'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        ) : (
          <div className="text-center py-10">
            <CheckCircle2 size={64} className="text-green-500 mx-auto" />
            <h2 className="text-2xl mt-4">Merci! Signalement transmis.</h2>
            <button onClick={() => window.location.reload()} className="mt-6 px-4 py-2 bg-blue-500 rounded">Nouveau signalement</button>
          </div>
        )}
      </div>
    </div>
  );
}