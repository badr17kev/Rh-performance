import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FiBell, FiSettings, FiFileText, FiEdit2, FiPlus, FiCheck, FiX, FiSend } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function FonctionnaireDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [fonctionnaire, setFonctionnaire] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Informations");
  
  // Forms state
  const [showNotationForm, setShowNotationForm] = useState(false);
  const [newNotation, setNewNotation] = useState({ annee: new Date().getFullYear(), note: "", appreciation: "" });
  
  const [showAvancementForm, setShowAvancementForm] = useState(false);
  const [newAvancement, setNewAvancement] = useState({ echelon_avant: "", echelon_apres: "", date_effet: new Date().toISOString().split('T')[0] });

  const fetchFonctionnaire = async () => {
    try {
      const res = await api.get(`/fonctionnaires/${id}`);
      setFonctionnaire(res.data.data);
    } catch (err) {
      console.error("Failed to load fonctionnaire", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFonctionnaire();
  }, [id]);

  // Handlers for Notations
  const handleCreateNotation = async () => {
    try {
      await api.post(`/fonctionnaires/${id}/notations`, newNotation);
      setShowNotationForm(false);
      setNewNotation({ annee: new Date().getFullYear(), note: "", appreciation: "" });
      fetchFonctionnaire();
    } catch (err) { console.error(err); }
  };

  const handleActionNotation = async (notationId, action) => {
    try {
      await api.post(`/notations/${notationId}/${action}`);
      fetchFonctionnaire();
    } catch (err) { console.error(err); }
  };

  // Handlers for Avancements
  const handleCreateAvancement = async () => {
    try {
      await api.post(`/fonctionnaires/${id}/avancements`, { ...newAvancement, fonctionnaire_id: id });
      setShowAvancementForm(false);
      setNewAvancement({ echelon_avant: "", echelon_apres: "", date_effet: new Date().toISOString().split('T')[0] });
      fetchFonctionnaire();
    } catch (err) { console.error(err); alert("Fonctionnaire non éligible ou erreur"); }
  };

  const handleActionAvancement = async (avancementId, action) => {
    try {
      await api.post(`/avancements/${avancementId}/${action}`);
      fetchFonctionnaire();
    } catch (err) { console.error(err); }
  };

  const handleArchive = async () => {
    if (window.confirm("Voulez-vous vraiment archiver/supprimer ce fonctionnaire ?")) {
      try {
        await api.delete(`/fonctionnaires/${id}`);
        // Optionally redirect back to list
        window.location.href = "/fonctionnaires";
      } catch (err) {
        console.error("Failed to archive fonctionnaire", err);
        alert("Erreur lors de la suppression.");
      }
    }
  };

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-full text-slate-500 font-medium animate-pulse">Chargement du dossier...</div>;
  }

  if (!fonctionnaire) {
    return <div className="p-8 text-center text-red-500">Fonctionnaire introuvable.</div>;
  }

  const f = fonctionnaire;
  const initials = `${f.prenom?.[0] || ""}${f.nom?.[0] || ""}`.toUpperCase();

  // Aggregate timeline events
  const timelineEvents = [];
  f.avancements?.forEach(a => timelineEvents.push({ type: "AVANCEMENT", date: a.date_decision || a.created_at, desc: `Avancement d'échelon — passage de l'échelon ${a.echelon_precedent || '?'} à ${a.nouvel_echelon || '?'}` }));
  f.notations?.forEach(n => timelineEvents.push({ type: "NOTE", date: n.annee ? `${n.annee}-12-31` : n.created_at, desc: `Notation annuelle ${n.annee} — note ${n.note_definitive || n.note_proposee}/20` }));
  // Add a generic "Affectation" based on date_recrutement just to match the wireframe concept if empty
  if (f.date_recrutement) {
    timelineEvents.push({ type: "AFFECTATION", date: f.date_recrutement, desc: `Affectation — ${f.service?.nom || "Service Technique"} (${f.poste?.titre || "Agent"})` });
  }

  // Sort descending by date
  timelineEvents.sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Link to="/fonctionnaires" className="text-primary-600 hover:text-primary-700">Fonctionnaires</Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-700">{f.prenom} {f.nom}</span>
        </div>
        <div className="flex items-center gap-4 text-slate-500">
          <button className="hover:text-primary-600"><FiBell className="w-5 h-5" /></button>
          <button className="hover:text-primary-600"><FiSettings className="w-5 h-5" /></button>
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 overflow-hidden">
            {/* Fallback to generic user avatar or currently logged in user */}
            <img src="https://ui-avatars.com/api/?name=Admin+Centrale&background=106A98&color=fff" alt="User" />
          </div>
        </div>
      </div>

      <div className="flex-1 p-8 overflow-y-auto max-w-5xl mx-auto w-full space-y-6">
        
        {/* Header Profile Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold">
                {initials}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-slate-900">{f.prenom} {f.nom}</h1>
                  <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">Matricule {f.matricule}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {f.statut || "Actif"}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                    {f.cadre || "Administrateur"} - Éch. {f.echelon || "?"}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200">
                    {f.poste?.titre || "Chef de bureau"}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200">
                    {f.service?.nom || "Service Technique"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-primary-600 text-sm font-semibold rounded-lg shadow-sm transition-colors">
                <FiFileText /> Export PDF
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-lg shadow-sm shadow-primary-600/20 transition-colors">
                <FiEdit2 /> Modifier
              </button>
              <button onClick={handleArchive} className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 text-sm font-semibold rounded-lg shadow-sm transition-colors">
                <FiX /> Archiver
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-8 mt-8 border-b border-slate-100 px-2">
            {["Informations", "Avancements", "Notations", "Sanctions", "Historique"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-bold transition-colors relative ${activeTab === tab ? "text-primary-600" : "text-slate-500 hover:text-slate-700"}`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-t-full"></div>}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "Informations" && (
          <div className="space-y-6">
            
            {/* Info Grid */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Identité */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-6 border-b border-slate-100 pb-2">Identité</h3>
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Nom</div>
                    <div className="text-sm font-semibold text-slate-800">{f.nom}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Prénom</div>
                    <div className="text-sm font-semibold text-slate-800">{f.prenom}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">CIN</div>
                    <div className="text-sm font-semibold text-slate-800">{f.cin}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date Naissance</div>
                    <div className="text-sm font-semibold text-slate-800">{formatDate(f.date_naissance)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Téléphone</div>
                    <div className="text-sm font-semibold text-primary-600">{f.telephone || "0661-234567"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</div>
                    <div className="text-sm font-semibold text-primary-600">{f.email || `${f.prenom[0].toLowerCase()}.${f.nom.toLowerCase()}@larache.ma`}</div>
                  </div>
                </div>
              </div>

              {/* Position Administrative */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-6 border-b border-slate-100 pb-2">Position Administrative</h3>
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cadre</div>
                    <div className="text-sm font-semibold text-slate-800">{f.cadre || "-"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Grade</div>
                    <div className="text-sm font-semibold text-slate-800">{f.grade || "-"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Échelon</div>
                    <div className="text-sm font-semibold text-slate-800">{f.echelon || "-"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Indice</div>
                    <div className="text-sm font-semibold text-slate-800">{f.indice || "-"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Échelle</div>
                    <div className="text-sm font-semibold text-slate-800">{f.echelle || "-"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date Recrutement</div>
                    <div className="text-sm font-semibold text-slate-800">{formatDate(f.date_recrutement)}</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Timeline: Derniers Événements */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-8 border-b border-slate-100 pb-2">Derniers Événements</h3>
              
              <div className="relative pl-4 border-l-2 border-slate-100 space-y-8">
                {timelineEvents.map((evt, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle Node */}
                    <div className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 bg-white
                      ${evt.type === 'AVANCEMENT' ? 'border-primary-500' : 
                        evt.type === 'NOTE' ? 'border-emerald-500' : 
                        'border-blue-400'}`}
                    ></div>
                    
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 pl-4">
                      <div>
                        <div className="text-[10px] font-bold text-slate-500 mb-1">{formatDate(evt.date)}</div>
                        <div className="text-sm font-semibold text-slate-800">{evt.desc}</div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 w-fit
                        ${evt.type === 'AVANCEMENT' ? 'bg-blue-100 text-blue-700' : 
                          evt.type === 'NOTE' ? 'bg-emerald-100 text-emerald-700' : 
                          'bg-slate-100 text-slate-600'}`}
                      >
                        {evt.type}
                      </div>
                    </div>
                  </div>
                ))}
                
                {timelineEvents.length === 0 && (
                  <div className="text-sm text-slate-400 pl-4 font-medium">Aucun événement enregistré.</div>
                )}
              </div>
            </div>

          </div>
        )}

        {activeTab === "Avancements" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-2">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase">Historique des avancements</h3>
              {user?.role === 'rh' && (
                <button onClick={() => setShowAvancementForm(!showAvancementForm)} className="flex items-center gap-1 text-sm text-primary-600 font-bold hover:text-primary-700">
                  <FiPlus /> Proposer un avancement
                </button>
              )}
            </div>

            {showAvancementForm && (
              <div className="mb-6 p-6 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Échelon Actuel</label>
                  <input type="number" className="w-full px-3 py-2 border rounded-lg text-sm" value={newAvancement.echelon_avant} onChange={e => setNewAvancement({...newAvancement, echelon_avant: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Nouvel Échelon</label>
                  <input type="number" className="w-full px-3 py-2 border rounded-lg text-sm" value={newAvancement.echelon_apres} onChange={e => setNewAvancement({...newAvancement, echelon_apres: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Date Effet</label>
                  <input type="date" className="w-full px-3 py-2 border rounded-lg text-sm" value={newAvancement.date_effet} onChange={e => setNewAvancement({...newAvancement, date_effet: e.target.value})} />
                </div>
                <div className="flex items-end">
                  <button onClick={handleCreateAvancement} className="w-full py-2 bg-primary-600 text-white font-bold rounded-lg text-sm hover:bg-primary-700">Enregistrer</button>
                </div>
              </div>
            )}

            {(!f.avancements || f.avancements.length === 0) ? (
              <div className="text-slate-500 text-sm py-4">Aucun avancement enregistré.</div>
            ) : (
              <div className="space-y-4">
                {f.avancements.map(a => (
                  <div key={a.id} className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <div className="font-bold text-slate-800">Échelon {a.echelon_avant} <span className="text-slate-400">→</span> {a.echelon_apres}</div>
                      <div className="text-xs text-slate-500 mt-1">Date d'effet : {formatDate(a.date_effet)}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${a.statut === 'validé' ? 'bg-emerald-100 text-emerald-700' : a.statut === 'proposé' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                        {a.statut?.toUpperCase()}
                      </span>
                      
                      {user?.role === 'directeur' && a.statut === 'proposé' && (
                        <div className="flex gap-2">
                          <button onClick={() => handleActionAvancement(a.id, 'valider')} className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded" title="Valider"><FiCheck /></button>
                          <button onClick={() => handleActionAvancement(a.id, 'rejeter')} className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded" title="Rejeter"><FiX /></button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "Notations" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-2">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase">Évaluations annuelles</h3>
              <button onClick={() => setShowNotationForm(!showNotationForm)} className="flex items-center gap-1 text-sm text-primary-600 font-bold hover:text-primary-700">
                <FiPlus /> Saisir une notation
              </button>
            </div>

            {showNotationForm && (
              <div className="mb-6 p-6 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Année</label>
                  <input type="number" className="w-full px-3 py-2 border rounded-lg text-sm" value={newNotation.annee} onChange={e => setNewNotation({...newNotation, annee: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Note / 20</label>
                  <input type="number" step="0.5" max="20" min="0" className="w-full px-3 py-2 border rounded-lg text-sm" value={newNotation.note} onChange={e => setNewNotation({...newNotation, note: e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1">Appréciation</label>
                  <div className="flex gap-2">
                    <input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" value={newNotation.appreciation} onChange={e => setNewNotation({...newNotation, appreciation: e.target.value})} placeholder="Ex: Excellent travail..." />
                    <button onClick={handleCreateNotation} className="px-6 py-2 bg-primary-600 text-white font-bold rounded-lg text-sm hover:bg-primary-700 shrink-0">Créer</button>
                  </div>
                </div>
              </div>
            )}

            {(!f.notations || f.notations.length === 0) ? (
              <div className="text-slate-500 text-sm py-4">Aucune notation enregistrée.</div>
            ) : (
              <div className="space-y-4">
                {f.notations.map(n => (
                  <div key={n.id} className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <div className="font-bold text-slate-800">Année {n.annee}</div>
                      <div className="text-xs text-slate-500 mt-1">Appréciation: {n.appreciation || '-'}</div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-lg font-black text-primary-600">{n.note}/20</div>
                      
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${n.statut === 'validé' ? 'bg-emerald-100 text-emerald-700' : n.statut === 'soumis' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>
                          {n.statut}
                        </span>
                        
                        <div className="flex gap-2">
                          {n.statut === 'brouillon' && (
                            <button onClick={() => handleActionNotation(n.id, 'soumettre')} className="flex items-center gap-1 text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded">
                              <FiSend /> Soumettre
                            </button>
                          )}
                          {user?.role === 'directeur' && n.statut === 'soumis' && (
                            <>
                              <button onClick={() => handleActionNotation(n.id, 'valider')} className="flex items-center gap-1 text-xs px-2 py-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-bold rounded">
                                <FiCheck /> Valider
                              </button>
                              <button onClick={() => handleActionNotation(n.id, 'rejeter')} className="flex items-center gap-1 text-xs px-2 py-1 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded">
                                <FiX /> Rejeter
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "Sanctions" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-6 border-b border-slate-100 pb-2">Mesures disciplinaires</h3>
            {(!f.sanctions || f.sanctions.length === 0) ? (
              <div className="text-slate-500 text-sm py-4">Dossier disciplinaire vierge.</div>
            ) : (
              <div className="space-y-4">
                {f.sanctions.map(s => (
                  <div key={s.id} className="p-4 rounded-xl border border-red-100 bg-red-50 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-red-800">{s.motif || 'Sanction disciplinaire'}</div>
                      <div className="text-xs text-red-600 mt-1">Prononcée le {formatDate(s.date_decision || s.created_at)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "Historique" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-6 border-b border-slate-100 pb-2">Journal d'activité</h3>
            <div className="text-slate-500 text-sm py-4 text-center border-2 border-dashed border-slate-200 rounded-xl p-8">
              Visualisation complète de l'historique administratif en cours de développement.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
