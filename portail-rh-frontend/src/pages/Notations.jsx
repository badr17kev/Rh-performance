import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  FiBell, FiHelpCircle, FiSettings, FiCalendar, FiSearch, 
  FiPlus, FiEye, FiDownload, FiEdit2, FiBarChart2, FiAward, FiAlertCircle 
} from "react-icons/fi";
import api from "../services/api";

export default function Notations() {
  const [stats, setStats] = useState(null);
  const [notations, setNotations] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsRes, notationsRes] = await Promise.all([
          api.get("/notations/stats"),
          api.get("/notations", { params: { page, search } })
        ]);
        setStats(statsRes.data);
        setNotations(notationsRes.data.data);
        setMeta(notationsRes.data.meta);
      } catch (err) {
        console.error("Failed to load notations data", err);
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

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-full text-slate-500 font-medium animate-pulse">Chargement de la campagne...</div>;
  }

  // Fallbacks if DB is empty
  const s = stats || {
    total_saisis: 0,
    total_notations: 0,
    moyenne_generale: 0,
    top_service: null,
    actions_requises: 0
  };
  
  const pctComplete = s.total_notations > 0 ? Math.round((s.total_saisis / s.total_notations) * 100) : 0;

  return (
    <div className="flex flex-col h-full bg-slate-50">
      
      {/* Top Header */}
      <div className="bg-white px-8 py-4 flex justify-between items-center shrink-0 border-b border-slate-200">
        <h1 className="text-xl font-bold text-slate-800">Notations</h1>
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-slate-600 relative">
            <FiBell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="text-slate-400 hover:text-slate-600"><FiHelpCircle className="w-5 h-5" /></button>
          <button className="text-slate-400 hover:text-slate-600"><FiSettings className="w-5 h-5" /></button>
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <div className="text-sm font-bold text-slate-800">Admin Larache</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Directeur RH</div>
            </div>
            <img src="https://ui-avatars.com/api/?name=Admin+Larache&background=106A98&color=fff" alt="User" className="w-9 h-9 rounded-full" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Campaign Banner */}
          <div className="bg-primary-600 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between shadow-sm">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <FiCalendar className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold">Campagne de notation {new Date().getFullYear()}</h2>
                <p className="text-primary-100 text-sm">Clôture le 30 juin {new Date().getFullYear()} — 15 jours restants</p>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold">{s.total_saisis}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary-200">Saisis</div>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-bold">{s.total_notations}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary-200">Total</div>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-bold">{pctComplete}%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary-200">Complété</div>
              </div>
              <button className="ml-4 px-6 py-2.5 bg-white text-primary-700 font-bold text-sm rounded-lg hover:bg-primary-50 transition-colors shadow-sm">
                Gérer la campagne
              </button>
            </div>
          </div>

          {/* Filters & Actions */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Rechercher..." 
                  value={search}
                  onChange={handleSearch}
                  className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-64 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" 
                />
              </div>
              <select className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white focus:outline-none">
                <option>Campagne {new Date().getFullYear()}</option>
              </select>
              <select className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white focus:outline-none">
                <option>Tous les services</option>
              </select>
              <select className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white focus:outline-none">
                <option>Tous les statuts</option>
              </select>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold rounded-lg shadow-sm transition-colors">
              <FiPlus /> Saisir notation
            </button>
          </div>

          {/* Data Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Fonctionnaire</th>
                    <th className="px-6 py-4">Matricule</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Campagne</th>
                    <th className="px-6 py-4">Note / 20</th>
                    <th className="px-6 py-4">Appréciation</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {notations.map((n) => {
                    const isSaisi = n.statut === 'validé' || n.note !== null;
                    const isAttente = n.statut === 'brouillon' || n.statut === 'soumis' || n.note === null;

                    return (
                      <tr key={n.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                              {getInitials(n.fonctionnaire?.nom, n.fonctionnaire?.prenom)}
                            </div>
                            <span className="font-bold text-slate-800">
                              {n.fonctionnaire?.prenom?.[0]}. {n.fonctionnaire?.nom}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{n.fonctionnaire?.matricule}</td>
                        <td className="px-6 py-4 text-slate-500">{n.fonctionnaire?.service?.nom || '-'}</td>
                        <td className="px-6 py-4 text-slate-500">{n.annee}</td>
                        <td className="px-6 py-4 font-bold">
                          {isSaisi ? (
                            <span className="text-emerald-600">{n.note}</span>
                          ) : (
                            <span className="text-slate-300">—</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {isSaisi ? n.appreciation || 'Bien' : '—'}
                        </td>
                        <td className="px-6 py-4">
                          {isSaisi ? (
                            <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">Saisi</span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-wider">En attente</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 text-slate-400">
                            {isSaisi ? (
                              <>
                                <button className="p-1.5 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"><FiEye /></button>
                                <button className="p-1.5 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"><FiDownload /></button>
                              </>
                            ) : (
                              <button className="p-1.5 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"><FiEdit2 /></button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {notations.length === 0 && (
                    <tr>
                      <td colSpan="8" className="px-6 py-8 text-center text-slate-500">Aucune notation trouvée.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            {!loading && meta && meta.last_page > 1 && (
              <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-sm text-slate-500">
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
                        className={`w-8 h-8 flex items-center justify-center border rounded font-bold shadow-sm ${page === pageNum ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'}`}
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

          {/* Bottom Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Moyenne Générale</h3>
                <FiBarChart2 className="text-primary-600 w-5 h-5" />
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-bold text-slate-800">{s.moyenne_generale}</span>
                <span className="text-sm font-bold text-emerald-500 mb-1">+0.4↗</span>
              </div>
              <p className="text-xs text-slate-500">Moyenne calculée sur {s.total_saisis} notations saisies (Campagne {new Date().getFullYear()}).</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Top Service</h3>
                <FiAward className="text-amber-500 w-5 h-5" />
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold text-amber-600 truncate max-w-[150px]">
                  {s.top_service?.nom ? s.top_service.nom.split(' – ')[0] : '-'}
                </span>
                <span className="text-sm font-bold text-slate-500 mb-1">({s.top_service?.avg_note || 0} avg)</span>
              </div>
              <p className="text-xs text-slate-500">Le service {s.top_service?.nom?.split(' – ')[0] || '-'} présente les scores les plus élevés cette année.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Actions Requises</h3>
                <FiAlertCircle className="text-red-500 w-5 h-5" />
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-bold text-red-600">{s.actions_requises}</span>
                <span className="text-sm font-bold text-slate-700 mb-1">Restants</span>
              </div>
              <p className="text-xs text-slate-500">Dossiers dont la notation n'a pas encore été finalisée par les chefs.</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
