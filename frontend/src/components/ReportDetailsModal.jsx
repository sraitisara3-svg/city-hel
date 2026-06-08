import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Camera, Shield } from 'lucide-react';
import LeafletMap from './LeafletMap';

function ReportDetailsModal({ selectedReport, selectedReportImageUrl, setSelectedReport }) {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.98, opacity: 0 }} className="bg-[#161b22] border border-white/10 w-full max-w-5xl rounded-sm overflow-hidden flex flex-col md:flex-row h-[80vh] shadow-2xl text-white">
        <div className="w-full md:w-1/2 bg-[#0b0e14] relative border-r border-white/5 flex items-center justify-center">
          {selectedReport.imageUrl ? (
            <img src={selectedReportImageUrl} className="w-full h-full object-cover" alt="Signalement" />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-600 gap-2">
              <Camera size={32} strokeWidth={1} />
              <span className="uppercase text-[8px] tracking-widest">Aucun média joint</span>
            </div>
          )}
        </div>
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <button onClick={() => setSelectedReport(null)} className="mb-6 text-slate-400 hover:text-white uppercase text-[9px] font-bold tracking-wider flex items-center gap-1.5">
              <ChevronRight size={14} className="rotate-180" /> Fermer le dossier
            </button>
            <h2 className="text-2xl font-black uppercase tracking-tight mb-2 text-white border-b border-white/5 pb-3">{selectedReport.title}</h2>
            <p className="text-slate-300 text-xs leading-relaxed mb-6 bg-[#0b0e14] p-3 rounded-sm border border-white/5">{selectedReport.description || "Aucune description technique."}</p>
            <div className="h-[200px] rounded-sm overflow-hidden border border-white/10">
              {selectedReport.lat && selectedReport.lng && (
                <LeafletMap height="100%" interactive={false} center={[parseFloat(selectedReport.lat), parseFloat(selectedReport.lng)]} zoom={15} selectedLocation={{ lat: parseFloat(selectedReport.lat), lng: parseFloat(selectedReport.lng) }} />
              )}
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button className="flex-1 py-3 bg-[#ffc107] text-[#0b0e14] font-bold rounded-sm uppercase text-[10px] tracking-wider">Marquer comme Résolu</button>
            <button className="px-4 py-3 border border-white/10 text-white rounded-sm"><Shield size={16} /></button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ReportDetailsModal;