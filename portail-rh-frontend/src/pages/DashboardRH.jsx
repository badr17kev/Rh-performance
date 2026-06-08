import { useState, useEffect } from "react";
import { FiUsers, FiAward, FiUserPlus } from "react-icons/fi";
import KpiCard from "../components/dashboard/KpiCard";
import UpdateItem from "../components/dashboard/UpdateItem";
import FeedItem from "../components/dashboard/FeedItem";
import api from "../services/api";

export default function DashboardRH() {
  const [stats, setStats] = useState({
    total_fonctionnaires: 0,
    avancements_en_attente: 0,
    postes_vacants: 0 // Placeholder until backend adds this
  });
  const [recentUpdates, setRecentUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch KPI stats
        const statsRes = await api.get("/dashboard");
        setStats(prev => ({ ...prev, ...statsRes.data }));

        // Fetch recent employees for "Mises à jour récentes" feed
        const funcRes = await api.get("/fonctionnaires");
        // We'll take the first 3 for the recent feed
        setRecentUpdates(funcRes.data.data.slice(0, 3));
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getInitials = (nom, prenom) => {
    return `${nom?.[0] || ""}${prenom?.[0] || ""}`.toUpperCase();
  };

  if (loading) {
    return <div className="p-8 flex items-center justify-center h-full text-slate-500 font-medium animate-pulse">Chargement des données temps réel...</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
            Pilotage <span className="text-primary-600">Stratégique</span>
          </h1>
          <p className="text-slate-500 font-medium">
            Analyse temps réel du capital humain communal. Visualisez les indicateurs clés de performance et pilotez vos effectifs avec précision.
          </p>
        </div>
        
        <div className="flex flex-col items-end gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg shadow-sm transition-colors">
              Exporter
            </button>
            <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-lg shadow-sm shadow-primary-600/20 transition-colors">
              Nouvelle analyse
            </button>
          </div>
          <div className="text-xs font-bold text-slate-400 tracking-widest uppercase">
            Aujourd'hui: <span className="text-slate-600">
              {new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          title="Effectif Total" 
          value={stats.total_fonctionnaires.toString().padStart(2, '0')} 
          icon={<FiUsers className="w-5 h-5" />}
          trend={{ type: "positive", text: "+3.2% vs mois dernier" }}
        />
        <KpiCard 
          title="Avancements" 
          value={stats.avancements_en_attente.toString().padStart(2, '0')} 
          icon={<FiAward className="w-5 h-5" />}
          trend={{ type: "warning", text: "ÉCHÉANCE < 30 JOURS" }}
        />
        <KpiCard 
          title="Postes Vacants" 
          value="07" // Static for now until backend provides it
          icon={<FiUserPlus className="w-5 h-5 text-white/70" />}
          variant="solid"
          action={{ label: "Ouvrir le recrutement" }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (Updates & Chart) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          
          {/* Mises à jour */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                Mises à jour récentes
              </h2>
              <a href="/fonctionnaires" className="text-xs font-bold text-primary-600 hover:text-primary-700 uppercase tracking-wider">
                Archives complètes
              </a>
            </div>
            
            <div className="space-y-3">
              {recentUpdates.length > 0 ? (
                recentUpdates.map(f => (
                  <UpdateItem 
                    key={f.id}
                    initials={getInitials(f.nom, f.prenom)} 
                    name={`${f.prenom} ${f.nom}`} 
                    department={f.service?.nom || "Service Non Assigné"} 
                    status={f.statut || "ACTIF"} 
                  />
                ))
              ) : (
                <div className="p-4 text-center text-slate-500 text-sm border border-dashed border-slate-200 rounded-xl">
                  Aucune mise à jour récente
                </div>
              )}
            </div>
          </section>

          {/* Densité par division (Placeholder for Chart) */}
          <section className="bg-white border border-slate-100 rounded-2xl p-6 min-h-[300px] shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                  Densité par division
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Répartition analytique des effectifs par genre
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary-600"></span>HOMMES</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-200"></span>FEMMES</div>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-sm font-semibold">
              [Zone Graphique Chart.js / Recharts]
            </div>
          </section>
        </div>

        {/* Right Column (Intelligence Feed) */}
        <div className="lg:col-span-5 xl:col-span-4">
          <section className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm h-full flex flex-col">
            <div className="flex items-center gap-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <h2 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                Intelligence Feed
              </h2>
            </div>

            <div className="flex-1 flex flex-col">
              <FeedItem 
                type="priority"
                title="Alerte Prioritaire"
                description={`Dossiers d'avancement (${stats.eligibles_avancement || 0}) en dépassement critique de délai de traitement.`}
                time="Il y a 45 min"
              />
              <FeedItem 
                type="warning"
                title="Planification"
                description="Départ en retraite prévu pour 3 agents du service Technique au T4 2025."
                time="Il y a 2 heures"
              />
              <FeedItem 
                type="info"
                title="Note de service"
                description="Ouverture officielle de la campagne de notation annuelle des agents territoriaux."
                time="Hier, 09:15"
              />
            </div>

            <button className="mt-6 w-full py-3 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-slate-50 transition-colors">
              Tout traiter
            </button>
          </section>
        </div>

      </div>

    </div>
  );
}
