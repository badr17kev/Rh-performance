import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  FiBell, FiHelpCircle, FiSearch, FiPlus, FiCalendar, FiAlertTriangle 
} from "react-icons/fi";
import api from "../services/api";

export default function Avancements() {
  const [stats, setStats] = useState(null);
  const [avancements, setAvancements] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsRes, avancementsRes] = await Promise.all([
          api.get("/avancements/stats"),
          api.get("/avancements", { params: { page, search } })
        ]);
        setStats(statsRes.data);
        setAvancements(avancementsRes.data.data);
        setMeta(avancementsRes.data.meta);
      } catch (err) {
        console.error("Failed to load avancements data", err);
      } finally {
        setLoading(false);
      }
    };
    
    const timer = setTimeout(() => {
      fetchData();
    }, 300);
    return () => clearTimeout(timer);
  }, [page, search]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const getInitials = (nom, prenom) => {
    return `${nom?.[0] || ""}${prenom?.[0] || ""}`.toUpperCase();
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-full text-slate-500 font-medium animate-pulse">Chargement des avancements...</div>;
  }

  const s = stats || {
    a_traiter: 0,
    en_cours: 0,
    valides: 0,
    bloques: 0
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      
      {/* Top Header */}
      <div className="bg-white px-8 py-4 flex justify-between items-center shrink-0 border-b border-slate-200">
        <h1 className="text-xl font-bold text-primary-700">Avancements</h1>
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-slate-600 relative">
            <FiBell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="text-slate-400 hover:text-slate-600"><FiHelpCircle className="w-5 h-5" /></button>
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <div className="text-sm font-bold text-slate-800">Amin EL IDRISSI</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Administrateur RH</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center">
              <span className="text-white text-xs font-bold">AE</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-500 mb-2">À traiter</h3>
              <div className="text-3xl font-bold text-amber-600 mb-2">{s.a_traiter}</div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-600 flex items-center gap-1">
                <FiCalendar /> Délai &lt; 30 jours
              </p>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-500 mb-2">En cours</h3>
              <div className="text-3xl font-bold text-primary-600 mb-2">{s.en_cours}</div>
              <p className="text-xs font-medium text-slate-500">En attente validation</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-500 mb-2">Validés ({new Date().getFullYear()})</h3>
              <div className="text-3xl font-bold text-emerald-600 mb-2">{s.valides}</div>
              <p className="text-xs font-medium text-emerald-600">Cette année</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-500 mb-2">Bloqués</h3>
              <div className="text-3xl font-bold text-red-600 mb-2">{s.bloques}</div>
              <p className="text-xs font-medium text-red-600">Dossier incomplet</p>
            </div>
          </div>

          {/* Filters & Actions */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Nom, matricule..." 
                  value={search}
                  onChange={handleSearch}
                  className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm w-64 focus:outline-none focus:ring-1 focus:ring-primary-500" 
                />
              </div>
              <select className="px-4 py-2 bg-slate-50 border-none rounded-lg text-sm text-slate-600 focus:outline-none">
                <option>Tous les statuts</option>
              </select>
              <select className="px-4 py-2 bg-slate-50 border-none rounded-lg text-sm text-slate-600 focus:outline-none">
                <option>Tous les types</option>
              </select>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-700 hover:bg-primary-800 text-white text-sm font-medium rounded-lg transition-colors">
              <FiPlus /> Nouvel avancement
            </button>
          </div>

          {/* Data Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Fonctionnaire</th>
                    <th className="px-6 py-4">Matricule</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">De → Vers</th>
                    <th className="px-6 py-4">Date effet</th>
                    <th className="px-6 py-4">Ancienneté Requise</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {avancements.map((a) => {
                    let statusBadgeClass = "bg-slate-100 text-slate-600";
                    let statusText = "Inconnu";
                    
                    if (a.statut === 'proposé') {
                      statusBadgeClass = "bg-orange-100 text-orange-700";
                      statusText = "À traiter";
                    } else if (a.statut === 'en_attente') {
                      statusBadgeClass = "bg-blue-100 text-blue-700";
                      statusText = "En cours";
                    } else if (a.statut === 'validé') {
                      statusBadgeClass = "bg-green-100 text-green-700";
                      statusText = "Validé";
                    } else if (a.statut === 'bloqué' || a.statut === 'rejeté') {
                      statusBadgeClass = "bg-red-100 text-red-700";
                      statusText = "Bloqué";
                    }

                    return (
                      <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold">
                              {getInitials(a.fonctionnaire?.nom, a.fonctionnaire?.prenom)}
                            </div>
                            <span className="font-bold text-slate-800">
                              {a.fonctionnaire?.prenom} {a.fonctionnaire?.nom}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{a.fonctionnaire?.matricule}</td>
                        <td className="px-6 py-4 text-slate-500">Échelon</td>
                        <td className="px-6 py-4 font-medium text-primary-700">
                          Éch. {a.echelon_avant} → {a.echelon_apres}
                        </td>
                        <td className="px-6 py-4 text-slate-500">{formatDate(a.date_effet)}</td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-slate-600">100%</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${statusBadgeClass}`}>
                            {statusText}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right text-slate-400">
                          ...
                        </td>
                      </tr>
                    );
                  })}
                  {avancements.length === 0 && (
                    <tr>
                      <td colSpan="8" className="px-6 py-8 text-center text-slate-500">Aucun avancement trouvé.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            {!loading && meta && meta.last_page > 1 && (
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between text-sm text-slate-500">
                <div>Affichage de {meta.from || 0} à {meta.to || 0} sur {meta.total} entrées</div>
                <div className="flex items-center gap-1">
                  <button 
                    disabled={page === 1} 
                    onClick={() => setPage(page - 1)}
                    className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    &lt;
                  </button>
                  
                  {Array.from({ length: Math.min(5, meta.last_page) }, (_, i) => {
                    let pageNum = i + 1;
                    if (meta.last_page > 5 && page > 3) {
                      pageNum = page - 3 + i;
                      if (pageNum > meta.last_page) pageNum = meta.last_page - (5 - i - 1);
                    }
                    return (
                      <button 
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`w-8 h-8 flex items-center justify-center border rounded font-bold shadow-sm ${page === pageNum ? 'border-primary-700 bg-primary-700 text-white' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'}`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  {meta.last_page > 5 && page < meta.last_page - 2 && (
                    <>
                      <span className="px-2">...</span>
                      <button 
                        onClick={() => setPage(meta.last_page)}
                        className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white hover:bg-slate-50"
                      >
                        {meta.last_page}
                      </button>
                    </>
                  )}

                  <button 
                    disabled={page === meta.last_page} 
                    onClick={() => setPage(page + 1)}
                    className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    &gt;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Alert Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="md:col-span-2 bg-primary-700 rounded-xl p-6 text-white shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="relative z-10">
                <h3 className="font-bold mb-2">Commission Administrative Paritaire</h3>
                <p className="text-sm text-primary-100 max-w-lg mb-6">
                  La prochaine réunion pour la validation des grades "Administrateur Principal" est prévue pour le 24 Mai. Assurez-vous que tous les dossiers en attente soient complets.
                </p>
                <button className="px-4 py-2 border border-white/30 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                  Consulter l'agenda
                </button>
              </div>
              <FiCalendar className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5" />
            </div>

            <div className="bg-slate-100 border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                  <FiAlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{s.bloques} Dossiers bloqués</h3>
                  <p className="text-sm text-slate-500 mt-1">Action immédiate requise</p>
                </div>
              </div>
              <button className="w-full py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                Corriger maintenant
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
