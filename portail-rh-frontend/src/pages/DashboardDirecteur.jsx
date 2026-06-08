import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiUsers, FiTrendingUp, FiStar, FiShield, FiBriefcase, FiAlertCircle, FiAward, FiCheckSquare } from "react-icons/fi";
import api from "../services/api";

export default function DashboardDirecteur() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/dashboard");
        setData(res.data);
      } catch (err) {
        console.error("Failed to load director dashboard", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center h-full text-slate-500 font-medium animate-pulse">
        Chargement du tableau de bord Directeur...
      </div>
    );
  }

  const d = data || {
    total_fonctionnaires: 0,
    par_type: { MI: 0, IM: 0 },
    eligibles_avancement: 0,
    avancements_en_attente: 0,
    notations_a_valider: 0
  };

  const totalActions = d.avancements_en_attente + d.notations_a_valider;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <FiShield className="text-primary-700" /> Direction Générale
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-1">
            Supervision de l'administration municipale et validation des décisions RH.
          </p>
        </div>
        <div className="text-xs font-bold text-slate-400 tracking-widest uppercase">
          Session : <span className="text-slate-600">Directeur Général</span>
        </div>
      </div>

      {/* Alert Banner if pending actions */}
      {totalActions > 0 && (
        <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <FiAlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-amber-900 text-sm">Actions de validation requises</h3>
              <p className="text-xs text-amber-700 mt-0.5">
                Vous avez {d.notations_a_valider} notations et {d.avancements_en_attente} avancements en attente de votre signature.
              </p>
            </div>
          </div>
          <Link
            to="/directeur/validations"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm shrink-0 hover:-translate-y-0.5"
          >
            Traiter maintenant →
          </Link>
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Fonctionnaires */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 border border-primary-100 flex items-center justify-center shrink-0">
            <FiUsers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Effectif Total</div>
            <div className="text-3xl font-extrabold text-slate-800 leading-none mb-1">
              {d.total_fonctionnaires}
            </div>
            <div className="text-xs text-slate-500 font-medium">Agents communaux actifs</div>
          </div>
        </div>

        {/* Notations à valider */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center shrink-0">
            <FiStar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Notations à Valider</div>
            <div className="text-3xl font-extrabold text-slate-800 leading-none mb-1">
              {d.notations_a_valider}
            </div>
            <div className="text-xs text-slate-500 font-medium">Évaluations annuelles soumises</div>
          </div>
        </div>

        {/* Avancements en attente */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
            <FiTrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avancements à Valider</div>
            <div className="text-3xl font-extrabold text-slate-800 leading-none mb-1">
              {d.avancements_en_attente}
            </div>
            <div className="text-xs text-slate-500 font-medium">Promotions d'échelon proposées</div>
          </div>
        </div>

        {/* Éligibles avancement */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0">
            <FiAward className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Agents Éligibles</div>
            <div className="text-3xl font-extrabold text-slate-800 leading-none mb-1">
              {d.eligibles_avancement}
            </div>
            <div className="text-xs text-slate-500 font-medium">En attente de proposition RH</div>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Detailed Split & Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Staff Type Distribution */}
        <div className="lg:col-span-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h3 className="font-bold text-slate-800 text-base mb-6 pb-2 border-b border-slate-100">
              Répartition Statutaire de l'Effectif
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Category 1 */}
              <div className="border border-slate-100 rounded-xl p-6 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Personnel Permanent (IM)</h4>
                  <div className="text-4xl font-extrabold text-primary-700">
                    {d.par_type?.IM || 0}
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-4 leading-relaxed font-medium">
                  Agents civils permanents de la Commune de Larache soumis au statut de la fonction publique.
                </p>
              </div>

              {/* Category 2 */}
              <div className="border border-slate-100 rounded-xl p-6 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Personnel Intégré (MI)</h4>
                  <div className="text-4xl font-extrabold text-emerald-700">
                    {d.par_type?.MI || 0}
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-4 leading-relaxed font-medium">
                  Agents intégrés bénéficiant de régimes d'assimilation ou d'affectations spécifiques.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Direct Shortcuts */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm h-full flex flex-col justify-between">
            <h3 className="font-bold text-slate-800 text-base mb-6 pb-2 border-b border-slate-100">
              Raccourcis de Direction
            </h3>
            <div className="space-y-4 flex-1">
              <Link
                to="/directeur/validations"
                className="flex items-center gap-3 p-4 border border-slate-150 rounded-xl hover:bg-slate-50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <FiCheckSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-700 text-xs leading-none">Signer les validations</h4>
                  <span className="text-[10px] text-slate-400 font-medium">Notations & promotions</span>
                </div>
              </Link>

              <Link
                to="/fonctionnaires"
                className="flex items-center gap-3 p-4 border border-slate-150 rounded-xl hover:bg-slate-50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <FiUsers className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-700 text-xs leading-none">Effectif Municipal</h4>
                  <span className="text-[10px] text-slate-400 font-medium">Consulter les dossiers</span>
                </div>
              </Link>

              <Link
                to="/directeur/audit"
                className="flex items-center gap-3 p-4 border border-slate-150 rounded-xl hover:bg-slate-50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <FiShield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-700 text-xs leading-none">Journal d'Audit</h4>
                  <span className="text-[10px] text-slate-400 font-medium">Tracer l'activité du portail</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
