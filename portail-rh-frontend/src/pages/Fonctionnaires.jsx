import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FiSearch, FiDownload, FiPlus, FiMoreVertical, 
  FiBell, FiClock, FiGrid
} from "react-icons/fi";
import api from "../services/api";

export default function Fonctionnaires() {
  const navigate = useNavigate();
  const [fonctionnaires, setFonctionnaires] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    const fetchFonctionnaires = async () => {
      setLoading(true);
      try {
        const res = await api.get("/fonctionnaires", {
          params: { page, search }
        });
        setFonctionnaires(res.data.data);
        setMeta(res.data.meta);
      } catch (err) {
        console.error("Failed to load fonctionnaires", err);
      } finally {
        setLoading(false);
      }
    };
    // Basic debounce for search
    const timer = setTimeout(() => {
      fetchFonctionnaires();
    }, 300);
    return () => clearTimeout(timer);
  }, [page, search]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const res = await api.get("/export/excel", { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `fonctionnaires_${new Date().toISOString().split('T')[0]}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      console.error("Export failed", err);
    } finally {
      setIsExporting(false);
    }
  };

  const getInitials = (nom, prenom) => {
    return `${nom?.[0] || ""}${prenom?.[0] || ""}`.toUpperCase();
  };

  const getBadgeStyle = (badgeText) => {
    switch(badgeText) {
      case 'ACTIF':
        return 'bg-emerald-100 text-emerald-700';
      case 'AVANCEMENT':
        return 'bg-amber-100 text-amber-700';
      case 'NOTATION':
        return 'bg-blue-100 text-blue-700';
      case 'SANCTION':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      
      {/* Top Header */}
      <div className="bg-white px-8 py-4 flex justify-between items-center shrink-0 border-b border-slate-200">
        <h1 className="text-xl font-bold text-primary-700">Administration Transparente</h1>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-600">Fonctionnaires</span>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Rechercher un matricule..." 
                value={search}
                onChange={handleSearch}
                className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary-500" 
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-500">
            <button className="hover:text-primary-600 relative">
              <FiBell className="w-5 h-5" />
            </button>
            <button className="hover:text-primary-600"><FiClock className="w-5 h-5" /></button>
            <button className="hover:text-primary-600"><FiGrid className="w-5 h-5" /></button>
          </div>

          <div className="w-px h-6 bg-slate-200"></div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <div className="text-sm font-bold text-slate-800">Admin RH</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Administrateur</div>
            </div>
            <img src="https://ui-avatars.com/api/?name=Admin+RH&background=106A98&color=fff" alt="User" className="w-9 h-9 rounded-full" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-[1400px] mx-auto space-y-6">
          
          {/* Filter Bar */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Nom ou matricule..." 
                  value={search}
                  onChange={handleSearch}
                  className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm w-64 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" 
                />
              </div>
              <select className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white focus:outline-none">
                <option>Tous les Services</option>
              </select>
              <select className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white focus:outline-none">
                <option>Tous les Grades</option>
              </select>
              <select className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white focus:outline-none">
                <option>Tous les Statuts</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={handleExport}
                disabled={isExporting}
                className={`flex items-center gap-2 px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-lg text-sm transition-colors ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <FiDownload /> {isExporting ? 'Export en cours...' : 'Export'}
              </button>
              <button 
                onClick={() => navigate('/fonctionnaires/nouveau')}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg text-sm shadow-sm transition-colors"
              >
                <FiPlus /> Nouveau
              </button>
            </div>
          </div>

          <div className="text-sm font-semibold text-slate-500">
            Total : {meta?.total || 0} fonctionnaires
          </div>

          {/* Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-white border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  <tr>
                    <th className="px-6 py-4 w-10">
                      <input type="checkbox" className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                    </th>
                    <th className="px-4 py-4">Matricule</th>
                    <th className="px-6 py-4">Nom Complet</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Grade</th>
                    <th className="px-6 py-4">Échelon</th>
                    <th className="px-6 py-4">Poste Resp.</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan="9" className="px-6 py-8 text-center text-slate-500 animate-pulse">Chargement des données...</td>
                    </tr>
                  ) : fonctionnaires.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="px-6 py-8 text-center text-slate-500">Aucun fonctionnaire trouvé.</td>
                    </tr>
                  ) : (
                    fonctionnaires.map((f) => {
                      const badgeText = f.statut_badge || 'ACTIF';
                      const badgeClass = getBadgeStyle(badgeText);
                      
                      return (
                        <tr key={f.id} className="hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => navigate(`/fonctionnaire/${f.id}`)}>
                          <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                            <input type="checkbox" className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                          </td>
                          <td className="px-4 py-4 font-semibold text-primary-600">#{f.matricule || `F-${f.id.substring(0,4)}`}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-blue-50 text-primary-600 flex items-center justify-center text-xs font-bold shrink-0">
                                {getInitials(f.nom, f.prenom)}
                              </div>
                              <div className="font-bold text-slate-800">
                                {f.prenom} <br className="hidden" /> {f.nom}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-600">{f.service?.nom || '-'}</td>
                          <td className="px-6 py-4 text-slate-600">
                            <div className="max-w-[150px] truncate" title={f.grade}>{f.grade}</div>
                          </td>
                          <td className="px-6 py-4 font-semibold text-slate-700 text-center">{f.echelon}</td>
                          <td className="px-6 py-4 text-slate-600">
                            <div className="max-w-[150px] truncate" title={f.poste?.intitule || '-'}>{f.poste?.intitule || '-'}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${badgeClass}`}>
                              {badgeText}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors">
                              <FiMoreVertical />
                            </button>
                          </td>
                        </tr>
                      );
                    })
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
                    // Simple logic to show pages around current page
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

        </div>
      </div>
    </div>
  );
}
