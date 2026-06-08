import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FiUser,
  FiStar,
  FiTrendingUp,
  FiAlertCircle,
  FiDownload,
  FiCalendar,
  FiAward,
  FiBriefcase,
  FiShield,
  FiPhone,
  FiMail,
  FiLock,
  FiFileText,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiInfo
} from "react-icons/fi";
import api from "../services/api";

export default function MonEspace() {
  const location = useLocation();
  const { user: authUser } = useAuth();
  const [fonctionnaire, setFonctionnaire] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/moi");
        setFonctionnaire(res.data.data ?? res.data);
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center h-full text-slate-500 font-medium animate-pulse">
        Chargement de votre espace personnel...
      </div>
    );
  }

  if (!fonctionnaire) {
    return (
      <div className="p-8 text-center text-red-500 font-medium">
        Impossible de charger votre profil. Veuillez vous reconnecter.
      </div>
    );
  }

  const f = fonctionnaire;

  // ── Helpers ───────────────────────────────────────────────────────────────
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const calculateYears = (dateString) => {
    if (!dateString) return 0;
    const start = new Date(dateString);
    const now = new Date();
    return Math.floor((now - start) / (365.25 * 24 * 60 * 60 * 1000));
  };

  // Latest notation
  const sortedNotations = [...(f.notations || [])].sort(
    (a, b) => (b.annee || 0) - (a.annee || 0)
  );
  const latestNotation = sortedNotations[0];
  const latestNote = latestNotation?.note ?? null;

  // Avancements
  const sortedAvancements = [...(f.avancements || [])].sort(
    (a, b) =>
      new Date(b.date_decision || b.created_at || 0) -
      new Date(a.date_decision || a.created_at || 0)
  );
  const latestAvancement = sortedAvancements[0];

  // ── Timeline ──────────────────────────────────────────────────────────────
  const timelineEvents = [];

  f.avancements?.forEach((a) =>
    timelineEvents.push({
      type: "AVANCEMENT",
      date: a.date_effet || a.created_at,
      desc: `Avancement d'échelon — passage de l'échelon ${a.echelon_avant || "?"} à ${a.echelon_apres || "?"}`,
      statut: a.statut,
    })
  );

  f.notations?.forEach((n) =>
    timelineEvents.push({
      type: "NOTE",
      date: n.annee ? `${n.annee}-12-31` : n.created_at,
      desc: `Notation annuelle ${n.annee || "-"} — note ${n.note || "-"}/20`,
      statut: n.statut,
    })
  );

  f.sanctions?.forEach((s) =>
    timelineEvents.push({
      type: "SANCTION",
      date: s.date_sanction || s.created_at,
      desc: `Sanction disciplinaire — ${s.type_sanction || s.motif || "Voir détails"}`,
      statut: "en_vigueur",
    })
  );

  if (f.date_recrutement) {
    timelineEvents.push({
      type: "AFFECTATION",
      date: f.date_recrutement,
      desc: `Affectation initiale — ${f.service?.nom || "Service"} (${f.poste?.titre || "Agent"})`,
      statut: "validé",
    });
  }

  timelineEvents.sort((a, b) => new Date(b.date) - new Date(a.date));
  const displayedEvents = timelineEvents.slice(0, 6);

  // ── Color maps ────────────────────────────────────────────────────────────
  const circleColor = {
    AVANCEMENT: "border-primary-500",
    NOTE: "border-emerald-500",
    SANCTION: "border-red-500",
    AFFECTATION: "border-blue-400",
  };

  const badgeColor = {
    AVANCEMENT: "bg-blue-100 text-blue-700 border border-blue-200",
    NOTE: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    SANCTION: "bg-red-100 text-red-700 border border-red-200",
    AFFECTATION: "bg-slate-100 text-slate-600 border border-slate-200",
  };

  // ── KPI cards config ─────────────────────────────────────────────────────
  const kpiCards = [
    {
      label: "Mon Échelon",
      value: f.echelon ?? "-",
      detail: `${f.grade || "-"}`,
      icon: <FiAward className="w-5 h-5" />,
      iconBg: "bg-primary-50 text-primary-600 border border-primary-100",
    },
    {
      label: "Mon Ancienneté",
      value: `${calculateYears(f.date_recrutement)} ans`,
      detail: "dans la commune",
      icon: <FiCalendar className="w-5 h-5" />,
      iconBg: "bg-emerald-50 text-emerald-600 border border-emerald-100",
    },
    {
      label: "Ma Dernière Note",
      value: latestNote != null ? `${latestNote}` : "-",
      detail: latestNote != null ? `/ 20 — ${latestNotation.annee || ""}` : "Aucune notation",
      icon: <FiStar className="w-5 h-5" />,
      iconBg: "bg-amber-50 text-amber-600 border border-amber-100",
    },
    {
      label: "Mes Avancements",
      value: (f.avancements || []).length.toString().padStart(2, "0"),
      detail: latestAvancement
        ? `Dernier: ${formatDate(latestAvancement.date_effet)}`
        : "Aucun avancement",
      icon: <FiTrendingUp className="w-5 h-5" />,
      iconBg: "bg-blue-50 text-blue-600 border border-blue-100",
    },
  ];

  // ── Route-based render switching ──────────────────────────────────────────
  const path = location.pathname;

  // Render Sub-Views
  const renderContent = () => {
    switch (path) {
      case "/mon-espace/profil":
        return renderProfileView();
      case "/mon-espace/notations":
        return renderNotationsView();
      case "/mon-espace/avancements":
        return renderAvancementsView();
      case "/mon-espace/sanctions":
        return renderSanctionsView();
      case "/mon-espace/documents":
        return renderDocumentsView();
      case "/mon-espace":
      default:
        return renderDashboardView();
    }
  };

  // Get Page Headings Dynamically
  const getPageHeading = () => {
    switch (path) {
      case "/mon-espace/profil":
        return { title: "Mon Profil", subtitle: "Consultez vos coordonnées et votre dossier administratif personnel." };
      case "/mon-espace/notations":
        return { title: "Mes Notations", subtitle: "Consultez l'historique de vos évaluations de performance annuelles." };
      case "/mon-espace/avancements":
        return { title: "Mes Avancements", subtitle: "Suivi de vos promotions d'échelons et de votre évolution de carrière." };
      case "/mon-espace/sanctions":
        return { title: "Mes Sanctions", subtitle: "Liste des décisions disciplinaires enregistrées dans votre dossier." };
      case "/mon-espace/documents":
        return { title: "Mes Documents", subtitle: "Téléchargez vos attestations et documents de carrière officiels." };
      case "/mon-espace":
      default:
        return { title: "Mon Espace Personnel", subtitle: `Bienvenue, ${f.prenom} ${f.nom}. Voici un aperçu rapide de votre situation professionnelle.` };
    }
  };

  const { title, subtitle } = getPageHeading();

  // ── View Renders ──────────────────────────────────────────────────────────

  // 1. DASHBOARD VIEW
  function renderDashboardView() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiCards.map((card) => (
            <div
              key={card.label}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4 hover:shadow-md transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}>
                {card.icon}
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                  {card.label}
                </div>
                <div className="text-2xl font-bold text-slate-800 leading-none mb-1">
                  {card.value}
                </div>
                <div className="text-xs text-slate-500">{card.detail}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Overview Information & Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Identity/Position Summary */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                <h3 className="font-bold text-slate-800 text-base">Situation Administrative</h3>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                  {f.situation_administrative || "Actif"}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cadre</div>
                  <div className="text-sm font-semibold text-slate-800">{f.cadre || "-"}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Grade</div>
                  <div className="text-sm font-semibold text-slate-800">{f.grade || "-"}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Affectation</div>
                  <div className="text-sm font-semibold text-slate-800">{f.service?.nom || "-"}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Poste</div>
                  <div className="text-sm font-semibold text-slate-800">{f.poste?.titre || "-"}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Échelon / Échelle</div>
                  <div className="text-sm font-semibold text-slate-800">Éch. {f.echelon ?? "-"} / Cat. {f.echelle ?? "-"}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date Recrutement</div>
                  <div className="text-sm font-semibold text-slate-800">{formatDate(f.date_recrutement)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Timeline */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm h-full flex flex-col">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-8 border-b border-slate-100 pb-4">
                Historique Récent
              </h3>

              <div className="relative pl-4 border-l-2 border-slate-100 space-y-8 flex-1">
                {displayedEvents.map((evt, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle Node */}
                    <div
                      className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 bg-white ${circleColor[evt.type] || "border-slate-300"}`}
                    ></div>

                    <div className="flex flex-col gap-1.5 pl-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-400">
                          {formatDate(evt.date)}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${badgeColor[evt.type] || "bg-slate-100 text-slate-600"}`}>
                          {evt.type}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-800 leading-tight">
                        {evt.desc}
                      </div>
                    </div>
                  </div>
                ))}

                {displayedEvents.length === 0 && (
                  <div className="text-sm text-slate-400 pl-4 font-medium py-4">
                    Aucun événement enregistré.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. PROFILE VIEW
  function renderProfileView() {
    const email = f.email || authUser?.email || "-";
    const phone = f.telephone || "-";
    const initials = `${f.prenom?.[0] || ""}${f.nom?.[0] || ""}`.toUpperCase();

    return (
      <div className="space-y-8 animate-fadeIn">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          {/* Profile Header Card */}
          <div className="flex flex-col md:flex-row items-center gap-6 pb-8 border-b border-slate-100">
            <div className="w-20 h-20 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-3xl shadow-lg shadow-emerald-600/20">
              {initials}
            </div>
            <div className="text-center md:text-left space-y-1">
              <h2 className="text-2xl font-bold text-slate-800">{f.prenom} {f.nom}</h2>
              <p className="text-sm text-slate-500 font-medium">Matricule: {f.matricule || "-"}</p>
              <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md">
                  Statut: {f.situation_administrative || "Actif"}
                </span>
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 rounded-md">
                  {f.type_emploi === "MI" ? "Intégré" : "Civil"}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
            {/* Identity Info */}
            <div className="space-y-6">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase border-b border-slate-50 pb-2">
                Informations Personnelles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Nom Complet</div>
                  <div className="text-sm font-semibold text-slate-800">{f.nom} {f.prenom}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">CIN</div>
                  <div className="text-sm font-semibold text-slate-800">{f.cin || "-"}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date de Naissance</div>
                  <div className="text-sm font-semibold text-slate-800">{formatDate(f.date_naissance)}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Retraite Prévue</div>
                  <div className="text-sm font-semibold text-slate-800">
                    {f.date_naissance ? formatDate(new Date(new Date(f.date_naissance).setFullYear(new Date(f.date_naissance).getFullYear() + 60))) : "-"}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Details & Security */}
            <div className="space-y-6">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase border-b border-slate-50 pb-2">
                Coordonnées & Sécurité
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                    <FiPhone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Numéro de Téléphone</div>
                    <div className="text-sm font-semibold text-slate-800">{phone}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-slate-50 border border-slate-100 p-4 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                      <FiMail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Adresse E-mail</div>
                      <div className="text-sm font-semibold text-slate-800">{email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-lg">
                    <FiLock className="w-3.5 h-3.5" />
                    Authentifié
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. NOTATIONS VIEW
  function renderNotationsView() {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <tr>
                  <th className="px-8 py-4">Campagne</th>
                  <th className="px-8 py-4">Note / 20</th>
                  <th className="px-8 py-4">Appréciation Générale</th>
                  <th className="px-8 py-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {f.notations?.map((n) => {
                  let badge = "bg-slate-100 text-slate-600 border border-slate-200";
                  if (n.statut === "validé" || n.statut === "valide") {
                    badge = "bg-green-100 text-green-700 border border-green-200";
                  } else if (n.statut === "soumis") {
                    badge = "bg-blue-100 text-blue-700 border border-blue-200";
                  } else if (n.statut === "brouillon") {
                    badge = "bg-slate-100 text-slate-600 border border-slate-200";
                  } else if (n.statut === "rejeté") {
                    badge = "bg-red-100 text-red-700 border border-red-200";
                  }

                  return (
                    <tr key={n.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 font-bold text-slate-800">
                        Notation Annuelle {n.annee}
                      </td>
                      <td className="px-8 py-5">
                        {n.note != null ? (
                          <span className="text-emerald-600 font-extrabold text-base">{n.note}</span>
                        ) : (
                          <span className="text-slate-400 font-medium">—</span>
                        )}
                      </td>
                      <td className="px-8 py-5 text-slate-600 font-medium max-w-md truncate">
                        {n.appreciation || "Pas d'appréciation saisie"}
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${badge}`}>
                          {n.statut || "Saisi"}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {(!f.notations || f.notations.length === 0) && (
                  <tr>
                    <td colSpan="4" className="px-8 py-12 text-center text-slate-400 font-medium bg-slate-50/20">
                      <FiStar className="w-8 h-8 mx-auto text-slate-300 mb-3" />
                      Aucun enregistrement d'évaluation dans votre dossier.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 4. AVANCEMENTS VIEW
  function renderAvancementsView() {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <tr>
                  <th className="px-8 py-4">Événement</th>
                  <th className="px-8 py-4">De → Vers</th>
                  <th className="px-8 py-4">Date Effet</th>
                  <th className="px-8 py-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {f.avancements?.map((a) => {
                  let badge = "bg-slate-100 text-slate-600 border border-slate-200";
                  let statusText = a.statut;
                  if (a.statut === "validé") {
                    badge = "bg-green-100 text-green-700 border border-green-200";
                    statusText = "Validé";
                  } else if (a.statut === "proposé") {
                    badge = "bg-orange-100 text-orange-700 border border-orange-200";
                    statusText = "Proposé";
                  } else if (a.statut === "en_attente") {
                    badge = "bg-blue-100 text-blue-700 border border-blue-200";
                    statusText = "En cours";
                  } else if (a.statut === "rejeté") {
                    badge = "bg-red-100 text-red-700 border border-red-200";
                    statusText = "Rejeté";
                  }

                  return (
                    <tr key={a.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 font-bold text-slate-800">
                        Avancement d'échelon
                      </td>
                      <td className="px-8 py-5 text-primary-700 font-semibold">
                        Éch. {a.echelon_avant} → Éch. {a.echelon_apres}
                      </td>
                      <td className="px-8 py-5 text-slate-500 font-medium">
                        {formatDate(a.date_effet)}
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${badge}`}>
                          {statusText}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {(!f.avancements || f.avancements.length === 0) && (
                  <tr>
                    <td colSpan="4" className="px-8 py-12 text-center text-slate-400 font-medium bg-slate-50/20">
                      <FiTrendingUp className="w-8 h-8 mx-auto text-slate-300 mb-3" />
                      Aucun historique de promotion d'échelon enregistré.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 5. SANCTIONS VIEW
  function renderSanctionsView() {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <tr>
                  <th className="px-8 py-4">Date Décision</th>
                  <th className="px-8 py-4">Sanction</th>
                  <th className="px-8 py-4">Motif / Description</th>
                  <th className="px-8 py-4">Référence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {f.sanctions?.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5 text-slate-500 font-medium">
                      {formatDate(s.date_sanction)}
                    </td>
                    <td className="px-8 py-5 font-bold text-red-600">
                      {s.type_sanction}
                    </td>
                    <td className="px-8 py-5 text-slate-600 font-medium max-w-sm truncate">
                      {s.motif || "Pas de description fournie"}
                    </td>
                    <td className="px-8 py-5 text-slate-500 font-semibold">
                      {s.reference_decision || "N/A"}
                    </td>
                  </tr>
                ))}

                {(!f.sanctions || f.sanctions.length === 0) && (
                  <tr>
                    <td colSpan="4" className="px-8 py-12 text-center text-slate-400 font-medium bg-slate-50/20">
                      <FiAlertCircle className="w-8 h-8 mx-auto text-emerald-400/80 mb-3" />
                      Félicitations! Aucune sanction disciplinaire n'est enregistrée à votre dossier.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 6. DOCUMENTS VIEW
  function renderDocumentsView() {
    const documentMockups = [
      { name: "Attestation de Travail.pdf", category: "Administratif", date: "Prochainement" },
      { name: "Attestation de Salaire.pdf", category: "Finances / RH", date: "Prochainement" },
      { name: "Fiche de Notation Annuelle.pdf", category: "Performance", date: "Prochainement" }
    ];

    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Info Notification Card */}
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex items-start gap-4 shadow-sm">
          <FiInfo className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-emerald-800 text-sm">Fonctionnalité en cours de déploiement</h4>
            <p className="text-xs text-emerald-700 leading-relaxed font-medium">
              La signature numérique et le téléchargement autonome de vos documents administratifs officiels seront activés dans une prochaine mise à jour de la Commune de Larache.
            </p>
          </div>
        </div>

        {/* Mockup Documents Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {documentMockups.map((doc, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group border-dashed"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                  <FiFileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-700 text-sm leading-tight">{doc.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{doc.category}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-8 border-t border-slate-50 pt-4">
                <span className="text-xs text-slate-400 font-semibold">{doc.date}</span>
                <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg">
                  Bientôt
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── Main Page Layout ──────────────────────────────────────────────────────
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Dynamic Header section depending on tab */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
            Aujourd'hui :{" "}
            <span className="text-slate-600 font-bold">
              {new Date().toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Content */}
      <div className="mt-8">
        {renderContent()}
      </div>
    </div>
  );
}
