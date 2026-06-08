import { Routes, Route } from "react-router";
import ProtectedRoute from "../components/ProtectedRoute";

import Login from "../pages/Login";
import DashboardRH from "../pages/DashboardRH";
import DashboardDirecteur from "../pages/DashboardDirecteur";
import Fonctionnaires from "../pages/Fonctionnaires";
import NouveauFonctionnaire from "../pages/NouveauFonctionnaire";
import FonctionnaireDetail from "../pages/FonctionnaireDetail";
import Notations from "../pages/Notations";
import Avancements from "../pages/Avancements";
import StatistiquesRH from "../pages/StatistiquesRH";
import Profil from "../pages/Profil";
import Landing from "../pages/Landing";
import MonEspace from "../pages/MonEspace";
import Validations from "../pages/Validations";
import AuditLogs from "../pages/AuditLogs";

import MainLayout from "../layouts/MainLayout";
import FonctionnaireLayout from "../layouts/FonctionnaireLayout";
import DemoLayout from "../layouts/DemoLayout";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      
      {/* ── DEMO ROUTES (No Auth Required) ── */}
      <Route path="/demo/directeur" element={<DemoLayout role="directeur"><MainLayout /></DemoLayout>}>
        <Route index element={<DashboardDirecteur />} />
        <Route path="fonctionnaires" element={<Fonctionnaires />} />
        <Route path="fonctionnaires/nouveau" element={<NouveauFonctionnaire />} />
        <Route path="fonctionnaire/:id" element={<FonctionnaireDetail />} />
        <Route path="notations" element={<Notations />} />
        <Route path="avancements" element={<Avancements />} />
        <Route path="statistiques" element={<StatistiquesRH />} />
        <Route path="profil" element={<Profil />} />
        <Route path="validations" element={<Validations />} />
        <Route path="audit" element={<AuditLogs />} />
      </Route>

      <Route path="/demo/rh" element={<DemoLayout role="rh"><MainLayout /></DemoLayout>}>
        <Route index element={<DashboardRH />} />
        <Route path="fonctionnaires" element={<Fonctionnaires />} />
        <Route path="fonctionnaires/nouveau" element={<NouveauFonctionnaire />} />
        <Route path="fonctionnaire/:id" element={<FonctionnaireDetail />} />
        <Route path="notations" element={<Notations />} />
        <Route path="avancements" element={<Avancements />} />
        <Route path="statistiques" element={<StatistiquesRH />} />
        <Route path="profil" element={<Profil />} />
        <Route path="validations" element={<Validations />} />
        <Route path="audit" element={<AuditLogs />} />
      </Route>

      <Route path="/demo/fonctionnaire" element={<DemoLayout role="fonctionnaire"><FonctionnaireLayout /></DemoLayout>}>
        <Route index element={<MonEspace />} />
        <Route path="profil" element={<MonEspace />} />
        <Route path="notations" element={<MonEspace />} />
        <Route path="avancements" element={<MonEspace />} />
        <Route path="sanctions" element={<MonEspace />} />
        <Route path="documents" element={<MonEspace />} />
      </Route>

      {/* All layouts under ProtectedRoute */}
      <Route element={<ProtectedRoute />}>
        {/* Protected Routes – RH / Directeur Layout */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard-rh" element={<DashboardRH />} />
          <Route path="/dashboard-directeur" element={<DashboardDirecteur />} />
          <Route path="/fonctionnaires" element={<Fonctionnaires />} />
          <Route path="/fonctionnaires/nouveau" element={<NouveauFonctionnaire />} />
          <Route path="/fonctionnaire/:id" element={<FonctionnaireDetail />} />
          <Route path="/notations" element={<Notations />} />
          <Route path="/avancements" element={<Avancements />} />
          <Route path="/statistiques" element={<StatistiquesRH />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/directeur/validations" element={<Validations />} />
          <Route path="/directeur/audit" element={<AuditLogs />} />
        </Route>

        {/* Protected Routes – Fonctionnaire Layout */}
        <Route element={<FonctionnaireLayout />}>
          <Route path="/mon-espace" element={<MonEspace />} />
          <Route path="/mon-espace/profil" element={<MonEspace />} />
          <Route path="/mon-espace/notations" element={<MonEspace />} />
          <Route path="/mon-espace/avancements" element={<MonEspace />} />
          <Route path="/mon-espace/sanctions" element={<MonEspace />} />
          <Route path="/mon-espace/documents" element={<MonEspace />} />
        </Route>
      </Route>
    </Routes>
  );
}
