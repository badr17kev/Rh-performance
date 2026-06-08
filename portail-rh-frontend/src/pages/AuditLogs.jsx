import { useState, useEffect } from "react";
import { FiShield, FiUser, FiActivity, FiClock, FiSearch, FiCode } from "react-icons/fi";
import api from "../services/api";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedPayload, setSelectedPayload] = useState(null); // for modal payload viewer

  const fetchLogs = async (pageNumber = 1) => {
    setLoading(true);
    try {
      const res = await api.get(`/audit-logs?page=${pageNumber}`);
      const paginator = res.data;
      
      setLogs(paginator.data || []);
      setCurrentPage(paginator.current_page || 1);
      setLastPage(paginator.last_page || 1);
      setTotal(paginator.total || 0);
    } catch (err) {
      console.error("Failed to load audit logs", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(currentPage);
  }, [currentPage]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  };

  const getMethodBadgeClass = (action) => {
    if (!action) return "bg-slate-100 text-slate-700";
    const method = action.split(" ")[0];
    switch (method) {
      case "POST": return "bg-green-100 text-green-700 border border-green-200";
      case "PUT":
      case "PATCH": return "bg-blue-100 text-blue-700 border border-blue-200";
      case "DELETE": return "bg-red-100 text-red-700 border border-red-200";
      default: return "bg-slate-100 text-slate-700 border border-slate-200";
    }
  };

  if (loading && logs.length === 0) {
    return (
      <div className="p-8 flex items-center justify-center h-full text-slate-500 font-medium animate-pulse">
        Chargement du journal d'audit...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <FiShield className="text-primary-700" /> Journal d'Audit
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-1">
            Historique complet des actions administratives et modifications de données effectuées sur le portail.
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
            Total : {total} événements
          </span>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <tr>
                <th className="px-6 py-4">Horodatage</th>
                <th className="px-6 py-4">Utilisateur (Acteur)</th>
                <th className="px-6 py-4">Action & Requête</th>
                <th className="px-6 py-4">Type Entité</th>
                <th className="px-6 py-4">ID Entité</th>
                <th className="px-6 py-4 text-center">Données</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => {
                const userFonct = log.user?.fonctionnaire;
                const actorName = userFonct 
                  ? `${userFonct.prenom} ${userFonct.nom}` 
                  : `Admin (${log.user?.role || "Inconnu"})`;

                return (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-slate-500 text-xs font-medium">
                      <span className="flex items-center gap-1.5">
                        <FiClock className="w-3.5 h-3.5 shrink-0" />
                        {formatDate(log.created_at)}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-[10px] font-bold">
                          {log.user?.role?.[0]?.toUpperCase() || "U"}
                        </div>
                        <div className="flex flex-col">
                          <span>{actorName}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">
                            {log.user?.role}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getMethodBadgeClass(log.action)}`}>
                        {log.action?.split(" ")[0]}
                      </span>
                      <span className="ml-2 font-mono text-xs text-slate-500">
                        {log.action?.split(" ").slice(1).join(" ")}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-semibold bg-slate-50 text-slate-600 border border-slate-150 px-2 py-0.5 rounded">
                        {log.entity_type || "Général"}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-400 truncate max-w-[120px]" title={log.entity_id}>
                      {log.entity_id || "—"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {log.new_values ? (
                        <button
                          onClick={() => setSelectedPayload(JSON.parse(log.new_values))}
                          className="p-1 text-primary-600 hover:bg-primary-50 rounded transition-colors inline-flex items-center gap-1 text-xs font-bold"
                          title="Visualiser le payload"
                        >
                          <FiCode className="w-4 h-4" /> Détails
                        </button>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {logs.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-400 font-medium">
                    <FiShield className="w-8 h-8 mx-auto text-slate-300 mb-2 animate-pulse" />
                    Aucun enregistrement d'audit trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        {lastPage > 1 && (
          <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between text-sm text-slate-500">
            <div>
              Page <span className="font-bold text-slate-700">{currentPage}</span> sur{" "}
              <span className="font-bold text-slate-700">{lastPage}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-slate-200 rounded-lg bg-white font-bold text-xs hover:bg-slate-50 disabled:opacity-50 transition-colors"
              >
                Précédent
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, lastPage))}
                disabled={currentPage === lastPage}
                className="px-4 py-2 border border-slate-200 rounded-lg bg-white font-bold text-xs hover:bg-slate-50 disabled:opacity-50 transition-colors"
              >
                Suivant
              </button>
            </div>
          </div>
        )}
      </div>

      {/* JSON Payload Detail Modal */}
      {selectedPayload && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center shrink-0">
              <h3 className="font-bold text-slate-800 text-sm">Détail des Données (Payload)</h3>
              <button
                onClick={() => setSelectedPayload(null)}
                className="text-slate-400 hover:text-slate-600 font-extrabold text-base"
              >
                ✕
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 font-mono text-xs text-slate-700 bg-slate-900 text-slate-200">
              <pre>{JSON.stringify(selectedPayload, null, 2)}</pre>
            </div>
            <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 text-right shrink-0">
              <button
                onClick={() => setSelectedPayload(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
