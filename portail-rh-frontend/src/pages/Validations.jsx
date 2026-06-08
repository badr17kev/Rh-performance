import { useState, useEffect } from "react";
import { FiCheckCircle, FiXCircle, FiInfo, FiActivity, FiUser, FiAward, FiStar, FiTrendingUp } from "react-icons/fi";
import api from "../services/api";

export default function Validations() {
  const [notations, setNotations] = useState([]);
  const [avancements, setAvancements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actioning, setActioning] = useState(null); // id of row being processed
  const [message, setMessage] = useState(null);

  const fetchPendings = async () => {
    setLoading(true);
    try {
      const [notationsRes, avancementsRes] = await Promise.all([
        api.get("/notations"),
        api.get("/avancements")
      ]);
      
      // Filter pending ratings (statut === 'soumis' or 'brouillon' as fallback, but typically 'soumis')
      const allNotations = notationsRes.data.data || [];
      const pendingNotations = allNotations.filter(n => n.statut === "soumis" || n.statut === "brouillon");

      // Filter pending promotions (statut === 'proposé')
      const allAvancements = avancementsRes.data.data || [];
      const pendingAvancements = allAvancements.filter(a => a.statut === "proposé");

      setNotations(pendingNotations);
      setAvancements(pendingAvancements);
    } catch (err) {
      console.error("Failed to load validations", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendings();
  }, []);

  const handleValidateNotation = async (id, approve) => {
    setActioning(id);
    setMessage(null);
    try {
      const endpoint = approve ? `/notations/${id}/valider` : `/notations/${id}/rejeter`;
      await api.post(endpoint);
      setMessage({
        type: approve ? "success" : "warning",
        text: approve ? "L'évaluation a été validée avec succès." : "L'évaluation a été rejetée."
      });
      // Remove from view
      setNotations(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error("Action failed", err);
      setMessage({ type: "error", text: "L'opération a échoué. Veuillez réessayer." });
    } finally {
      setActioning(null);
    }
  };

  const handleValidateAvancement = async (id, approve) => {
    setActioning(id);
    setMessage(null);
    try {
      const endpoint = approve ? `/avancements/${id}/valider` : `/avancements/${id}/rejeter`;
      await api.post(endpoint);
      setMessage({
        type: approve ? "success" : "warning",
        text: approve ? "La promotion d'échelon a été validée avec succès." : "La promotion a été rejetée."
      });
      // Remove from view
      setAvancements(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error("Action failed", err);
      setMessage({ type: "error", text: "L'opération a échoué. Veuillez réessayer." });
    } finally {
      setActioning(null);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center h-full text-slate-500 font-medium animate-pulse">
        Chargement des validations en attente...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Validations</h1>
        <p className="text-slate-500 text-sm font-medium mt-1">
          Examinez et validez les évaluations et promotions d'échelon soumises.
        </p>
      </div>

      {/* Notifications Message */}
      {message && (
        <div className={`p-4 rounded-xl flex items-start gap-3 border text-sm font-medium transition-all ${
          message.type === "success" ? "bg-green-50 border-green-100 text-green-700" :
          message.type === "warning" ? "bg-amber-50 border-amber-100 text-amber-700" :
          "bg-red-50 border-red-100 text-red-700"
        }`}>
          <FiInfo className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{message.text}</span>
        </div>
      )}

      {/* 1. SECTION NOTATIONS / EVALUATIONS */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-l-4 border-amber-500 pl-3">
          <FiStar className="w-5 h-5 text-amber-500" />
          Évaluations annuelles à valider
          <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full font-bold">
            {notations.length}
          </span>
        </h2>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <tr>
                  <th className="px-6 py-4">Fonctionnaire</th>
                  <th className="px-6 py-4">Matricule</th>
                  <th className="px-6 py-4">Année</th>
                  <th className="px-6 py-4">Note / 20</th>
                  <th className="px-6 py-4">Appréciation</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {notations.map((n) => (
                  <tr key={n.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {n.fonctionnaire?.prenom} {n.fonctionnaire?.nom}
                    </td>
                    <td className="px-6 py-4 text-slate-500">{n.fonctionnaire?.matricule}</td>
                    <td className="px-6 py-4 text-slate-500">{n.annee}</td>
                    <td className="px-6 py-4 font-extrabold text-emerald-600 text-base">{n.note}</td>
                    <td className="px-6 py-4 text-slate-600 font-medium max-w-xs truncate">{n.appreciation || "-"}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleValidateNotation(n.id, true)}
                          disabled={actioning != null}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
                        >
                          <FiCheckCircle /> Valider
                        </button>
                        <button
                          onClick={() => handleValidateNotation(n.id, false)}
                          disabled={actioning != null}
                          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                        >
                          <FiXCircle /> Rejeter
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {notations.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-slate-400 font-medium bg-slate-50/20">
                      Aucune évaluation en attente de validation.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 2. SECTION PROMOTIONS / AVANCEMENTS */}
      <div className="space-y-4 pt-4">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-l-4 border-blue-500 pl-3">
          <FiTrendingUp className="w-5 h-5 text-blue-500" />
          Avancements d'échelon à valider
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-bold">
            {avancements.length}
          </span>
        </h2>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <tr>
                  <th className="px-6 py-4">Fonctionnaire</th>
                  <th className="px-6 py-4">Matricule</th>
                  <th className="px-6 py-4">De → Vers</th>
                  <th className="px-6 py-4">Date Effet</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {avancements.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {a.fonctionnaire?.prenom} {a.fonctionnaire?.nom}
                    </td>
                    <td className="px-6 py-4 text-slate-500">{a.fonctionnaire?.matricule}</td>
                    <td className="px-6 py-4 font-semibold text-primary-700">
                      Éch. {a.echelon_avant} → Éch. {a.echelon_apres}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(a.date_effet).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleValidateAvancement(a.id, true)}
                          disabled={actioning != null}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
                        >
                          <FiCheckCircle /> Valider
                        </button>
                        <button
                          onClick={() => handleValidateAvancement(a.id, false)}
                          disabled={actioning != null}
                          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                        >
                          <FiXCircle /> Rejeter
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {avancements.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-slate-400 font-medium bg-slate-50/20">
                      Aucune promotion d'échelon en attente de validation.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
