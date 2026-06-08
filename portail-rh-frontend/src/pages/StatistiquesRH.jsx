import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  FiBell, FiCalendar, FiDownload, FiUsers, FiClock, FiActivity,
  FiLogOut, FiStar, FiAlertCircle, FiUser, FiBriefcase, FiBarChart2, FiTrendingUp, FiAlertTriangle
} from "react-icons/fi";
import api from "../services/api";

export default function StatistiquesRH() {
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "demographie"
  const [loading, setLoading] = useState(true);
  const [overviewStats, setOverviewStats] = useState(null);
  const [demoStats, setDemoStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (activeTab === "overview" && !overviewStats) {
          setLoading(true);
          const res = await api.get("/statistiques/overview");
          setOverviewStats(res.data.overview);
        } else if (activeTab === "demographie" && !demoStats) {
          setLoading(true);
          const res = await api.get("/statistiques/demographie");
          setDemoStats(res.data);
        }
      } catch (err) {
        console.error("Failed to load statistiques data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeTab]);

  const o = overviewStats || {
    effectif_total: 0, age_moyen: 0, anciennete_moyenne: 0, taux_encadrement: 0,
    retraites_12m: 0, avancements_attente: 0, notations_non_soumises: 0, sanctions_actives: 0
  };

  const d = demoStats || {
    age_moyen: 0, age_median: 0, pct_femmes: 0, anciennete_moyenne: 0,
    sexe_repartition: { hommes: {count: 0, pct: 0}, femmes: {count: 0, pct: 0} },
    tranches_age: [], anciennete_tranches: []
  };

  const TopHeader = () => (
    <div className="bg-white px-8 py-4 flex justify-between items-center shrink-0 border-b border-slate-200">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-primary-700 hover:text-primary-800 cursor-pointer" onClick={() => setActiveTab('overview')}>Statistiques RH</h1>
        {activeTab === 'demographie' && (
          <>
            <span className="text-slate-400">&gt;</span>
            <span className="text-slate-600 font-medium">Démographie</span>
          </>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-slate-50">
          <FiCalendar className="w-4 h-4 text-slate-400" />
          <span>Janvier–Décembre {new Date().getFullYear()}</span>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-lg text-sm transition-colors">
          <FiDownload className="text-slate-500" /> Exporter
        </button>
        <button className="text-slate-400 hover:text-slate-600 relative">
          <FiBell className="w-5 h-5" />
        </button>
        <div className="w-px h-6 bg-slate-200 mx-2"></div>
        <img src="https://ui-avatars.com/api/?name=Larache+HR&background=106A98&color=fff" alt="User" className="w-9 h-9 rounded-full" />
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Top 4 KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
              <FiUsers className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Effectif total</h3>
          </div>
          <div className="text-3xl font-bold text-slate-800">{o.effectif_total}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
              <FiCalendar className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Âge moyen</h3>
          </div>
          <div className="text-3xl font-bold text-slate-800">{o.age_moyen} <span className="text-lg font-medium text-slate-400">ans</span></div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500">
              <FiClock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Ancienneté moyenne</h3>
          </div>
          <div className="text-3xl font-bold text-slate-800">{o.anciennete_moyenne} <span className="text-lg font-medium text-slate-400">ans</span></div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary-500">
              <FiActivity className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Taux d'encadrement</h3>
          </div>
          <div className="text-3xl font-bold text-primary-600">{o.taux_encadrement}%</div>
        </div>
      </div>

      {/* Second 4 KPIs (Alerts) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
              <FiLogOut className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Départs retraite &lt; 12 mois</h3>
          </div>
          <div className="text-3xl font-bold text-red-600">{o.retraites_12m}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
              <FiTrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Avancements en attente</h3>
          </div>
          <div className="text-3xl font-bold text-amber-600">{o.avancements_attente}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500">
              <FiStar className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Notations non soumises</h3>
          </div>
          <div className="text-3xl font-bold text-orange-600">{o.notations_non_soumises}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
              <FiAlertCircle className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-600">Sanctions actives</h3>
          </div>
          <div className="text-3xl font-bold text-red-600">{o.sanctions_actives}</div>
        </div>
      </div>

      {/* 8 Thematic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col hover:border-primary-300 transition-colors cursor-pointer" onClick={() => setActiveTab('demographie')}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
              <FiUser className="w-5 h-5" />
            </div>
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">12 Indicateurs</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Démographie</h3>
          <p className="text-sm text-slate-500 mb-4 flex-1">Âge • Sexe • Ancienneté • Pyramide</p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Pyramide des âges</span>
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Tranches d'âge</span>
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Homme/Femme</span>
          </div>
          <div className="text-primary-600 font-bold text-sm flex items-center gap-1 group">
            Voir les indicateurs <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col hover:border-primary-300 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
              <FiBriefcase className="w-5 h-5" />
            </div>
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">8 Indicateurs</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Structure Administrative</h3>
          <p className="text-sm text-slate-500 mb-4 flex-1">Services • Postes • Taux d'encadrement</p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Par service</span>
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Par poste</span>
          </div>
          <div className="text-primary-600 font-bold text-sm flex items-center gap-1 group">Voir les indicateurs <span>→</span></div>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col hover:border-primary-300 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <FiBarChart2 className="w-5 h-5" />
            </div>
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">15 Indicateurs</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Carrière & Grades</h3>
          <p className="text-sm text-slate-500 mb-4 flex-1">Grade • Échelle • Échelon • Ancienneté</p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Distribution grades</span>
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Échelles</span>
          </div>
          <div className="text-primary-600 font-bold text-sm flex items-center gap-1 group">Voir les indicateurs <span>→</span></div>
        </div>

        {/* Card 4 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col hover:border-primary-300 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
              <FiTrendingUp className="w-5 h-5" />
            </div>
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">6 Indicateurs</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Avancements</h3>
          <p className="text-sm text-slate-500 mb-4 flex-1">Éligibles • Soumis • Validés • Retards</p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Éligibles</span>
            <span className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded border border-slate-100">Retards</span>
          </div>
          <div className="text-primary-600 font-bold text-sm flex items-center gap-1 group">Voir les indicateurs <span>→</span></div>
        </div>

      </div>
    </div>
  );

  const renderDemographie = () => (
    <div className="p-0">
      {/* Tabs */}
      <div className="border-b border-slate-200 px-8 py-2 bg-white flex gap-6 overflow-x-auto">
        <button className="px-4 py-2 bg-primary-600 text-white font-semibold rounded-full text-sm shrink-0">Démographie</button>
        <button className="px-4 py-2 text-slate-500 hover:bg-slate-50 font-semibold rounded-full text-sm shrink-0 transition-colors">Structure Admin</button>
        <button className="px-4 py-2 text-slate-500 hover:bg-slate-50 font-semibold rounded-full text-sm shrink-0 transition-colors">Carrière & Grades</button>
        <button className="px-4 py-2 text-slate-500 hover:bg-slate-50 font-semibold rounded-full text-sm shrink-0 transition-colors">Avancements</button>
        <button className="px-4 py-2 text-slate-500 hover:bg-slate-50 font-semibold rounded-full text-sm shrink-0 transition-colors">Performance</button>
        <button className="px-4 py-2 text-slate-500 hover:bg-slate-50 font-semibold rounded-full text-sm shrink-0 transition-colors">Retraite</button>
        <button className="px-4 py-2 text-slate-500 hover:bg-slate-50 font-semibold rounded-full text-sm shrink-0 transition-colors">Risques RH</button>
      </div>

      <div className="p-8 max-w-7xl mx-auto space-y-6">
        
        {/* Top 4 KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Âge Moyen</h3>
            <div className="text-2xl font-bold text-primary-700">{d.age_moyen} <span className="text-sm font-medium text-slate-400">ans</span></div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Âge Médian</h3>
            <div className="text-2xl font-bold text-primary-700">{d.age_median} <span className="text-sm font-medium text-slate-400">ans</span></div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">% Femmes</h3>
            <div className="text-2xl font-bold text-primary-700">{d.pct_femmes}% <span className="text-sm font-medium text-slate-400">de l'effectif</span></div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Ancienneté Moyenne</h3>
            <div className="text-2xl font-bold text-primary-700">{d.anciennete_moyenne} <span className="text-sm font-medium text-slate-400">ans</span></div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800">Pyramide des Âges</h3>
              <div className="flex gap-4 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-primary-500"></div> Hommes</span>
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-pink-300"></div> Femmes</span>
              </div>
            </div>
            {/* CSS Pyramid Chart Placeholder */}
            <div className="space-y-4 max-w-md mx-auto relative py-4">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-100"></div>
              {[
                { label: '55-60', wH: '40%', wF: '20%' },
                { label: '50-54', wH: '60%', wF: '45%' },
                { label: '45-49', wH: '85%', wF: '50%' },
                { label: '40-44', wH: '70%', wF: '65%' },
                { label: '35-39', wH: '45%', wF: '40%' },
                { label: '30-34', wH: '20%', wF: '25%' },
                { label: '25-29', wH: '10%', wF: '15%' },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-center relative z-10 gap-8">
                  <div className="w-1/2 flex justify-end">
                    <div className="bg-primary-500 h-6" style={{ width: row.wH }}></div>
                  </div>
                  <div className="w-12 text-center text-xs font-bold text-slate-500 shrink-0">{row.label}</div>
                  <div className="w-1/2 flex justify-start">
                    <div className="bg-pink-300 h-6" style={{ width: row.wF }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">Ancienneté (Années)</h3>
            <div className="flex items-end justify-between h-48 pb-6 border-b border-slate-100">
               {/* Simplified Bar Chart */}
               {d.anciennete_tranches?.map((t, i) => (
                 <div key={i} className="flex flex-col items-center gap-2">
                   <div className="text-primary-600 font-bold text-sm">{t.count}</div>
                   <div className="w-10 bg-slate-100 rounded-t-sm" style={{ height: `${Math.max(20, (t.count/100)*150)}px`}}></div>
                   <div className="text-xs text-slate-400 mt-2">{t.label}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">Répartition par sexe</h3>
            <div className="flex flex-col items-center justify-center">
              {/* CSS Donut Chart */}
              <div className="relative w-40 h-40 rounded-full flex items-center justify-center mb-8" style={{ background: `conic-gradient(#0ea5e9 ${100-d.pct_femmes}%, #f9a8d4 0)`}}>
                <div className="w-28 h-28 bg-white rounded-full flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-slate-800">247</span>
                  <span className="text-xs text-slate-400">agents</span>
                </div>
              </div>
              <div className="w-full space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary-500"></div> Hommes (153)</span>
                  <span className="font-bold">62%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-pink-300"></div> Femmes (94)</span>
                  <span className="font-bold">38%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">Tranches d'âge</h3>
            <div className="space-y-6">
               {d.tranches_age?.map((t, i) => (
                 <div key={i}>
                   <div className="flex justify-between text-sm mb-1">
                     <span className="text-slate-500">{t.label}</span>
                     <span className="font-bold text-slate-800">{t.count} agents</span>
                   </div>
                   <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full bg-primary-500" style={{ width: `${(t.count/150)*100}%`}}></div>
                   </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">Sexe par service</h3>
            <div className="space-y-5">
               {/* Mock data for the specific chart in design */}
               {[
                 {s: 'Division Technique', h: 80, f: 0},
                 {s: 'Division Financière', h: 40, f: 60},
                 {s: 'Administration', h: 50, f: 50},
                 {s: 'Service Général', h: 100, f: 0},
                 {s: 'Informatique', h: 100, f: 0},
               ].map((item, i) => (
                 <div key={i}>
                   <div className="text-xs text-slate-500 mb-1">{item.s}</div>
                   <div className="w-full h-3 flex rounded-sm overflow-hidden">
                     <div className="bg-primary-600 h-full" style={{ width: `${item.h}%`}}></div>
                     {item.f > 0 && <div className="bg-pink-300 h-full" style={{ width: `${item.f}%`}}></div>}
                   </div>
                 </div>
               ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-full text-slate-500 font-medium animate-pulse">Chargement des statistiques...</div>;
  }

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <TopHeader />
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'overview' ? renderOverview() : renderDemographie()}
      </div>
    </div>
  );
}
