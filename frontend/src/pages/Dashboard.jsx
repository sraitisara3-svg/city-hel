import React, { useEffect, useState } from 'react';
import { Trash2, Eye, X, BarChart3 } from 'lucide-react';

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);

  // حساب الإحصائيات
  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status === "En attente").length;
  const doneReports = reports.filter(r => r.status === "Terminé").length;

  const fetchReports = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/reports');
      const data = await res.json();
      setReports(data);
    } catch (err) {
      console.error("Erreur fetch:", err);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const deleteReport = async (id) => {
    if (!id) return;
    
    if (window.confirm("Supprimer ce signalement ?")) {
      try {
        const url = `http://localhost:5000/api/reports/${id}`;
        const res = await fetch(url, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' }
        });

        if (res.ok) {
          setReports(reports.filter(r => r._id !== id));
        } else {
          alert(`Erreur: ${res.status} - Impossible de supprimer.`);
        }
      } catch (err) {
        console.error("Erreur réseau:", err);
        alert("Erreur réseau.");
      }
    }
  };

  return (
    <div className="p-8 bg-[#0b0e14] min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-6">Gestion des Signalements</h1>
      
      {/* قسم الإحصائيات */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-[#161b22] p-4 rounded-lg border border-white/10">
          <h3 className="text-slate-400 text-sm">Total</h3>
          <p className="text-2xl font-bold">{totalReports}</p>
        </div>
        <div className="bg-[#161b22] p-4 rounded-lg border border-white/10">
          <h3 className="text-slate-400 text-sm">En attente</h3>
          <p className="text-2xl font-bold text-amber-500">{pendingReports}</p>
        </div>
        <div className="bg-[#161b22] p-4 rounded-lg border border-white/10">
          <h3 className="text-slate-400 text-sm">Terminés</h3>
          <p className="text-2xl font-bold text-green-500">{doneReports}</p>
        </div>
      </div>

      {/* الجدول */}
      <table className="w-full text-left border-collapse bg-[#161b22] rounded-lg overflow-hidden">
        <thead className="bg-[#1c222d] text-slate-400 text-xs uppercase">
          <tr>
            <th className="p-4">Titre</th>
            <th className="p-4">Utilisateur</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {reports.map((r) => (
            <tr key={r._id} className="hover:bg-white/5 transition">
              <td className="p-4">{r.title || "Sans titre"}</td>
              <td className="p-4 text-sm text-slate-300">{r.userEmail || "Anonyme"}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-[10px] ${r.status === "Terminé" ? "bg-green-500/20 text-green-500" : "bg-amber-500/20 text-amber-500"}`}>
                  {r.status || "En attente"}
                </span>
              </td>
              <td className="p-4 flex gap-2">
                <button onClick={() => setSelected(r)} className="p-2 bg-blue-500/10 text-blue-400 rounded hover:bg-blue-500/20">
                  <Eye size={16}/>
                </button>
                <button onClick={() => deleteReport(r._id)} className="p-2 bg-red-500/10 text-red-400 rounded hover:bg-red-500/20">
                  <Trash2 size={16}/>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* زر Power BI */}
      <div className="mt-8 flex justify-center">
        <button 
          onClick={() => window.open("https://app.powerbi.com/reportEmbed?reportId=b925f5e3-9c3e-4cc5-a55b-794f397a5a9e&autoAuth=true&ctid=dae54ad7-43df-47b7-ae86-4ac13ae567af", "_blank")}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold transition flex items-center gap-2"
        >
          <BarChart3 size={20}/>
          Voir l'analyse sur Power BI
        </button>
      </div>

      {/* نافذة التفاصيل */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-[#161b22] p-6 rounded-lg w-full max-w-xl border border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Détails</h2>
              <button onClick={() => setSelected(null)}><X size={20}/></button>
            </div>
            <div className="space-y-3 text-sm text-slate-200">
              <p><strong>Description:</strong> {selected.description || 'Aucune description'}</p>
              <p><strong>Email:</strong> {selected.userEmail || 'Non renseigné'}</p>
              <p><strong>Latitude:</strong> {selected.lat ?? 'N/A'}</p>
              <p><strong>Longitude:</strong> {selected.lng ?? 'N/A'}</p>
            </div>
            {selected.images && selected.images.length > 0 ? (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {selected.images.map((src, index) => (
                  <img key={index} src={src} alt={`Report ${index + 1}`} className="h-32 w-full object-cover rounded" />
                ))}
              </div>
            ) : selected.imageUrl ? (
              <img src={selected.imageUrl} className="mt-4 w-full h-32 object-cover rounded" alt="Report" />
            ) : (
              <p className="mt-4 text-slate-400">Aucune image disponible.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;