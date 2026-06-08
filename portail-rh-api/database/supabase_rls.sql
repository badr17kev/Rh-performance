-- =====================================================
-- Étape G — RLS Supabase (à exécuter dans le SQL Editor)
-- =====================================================
-- Laravel accède via service_role (bypass RLS).
-- Ce RLS protège l'accès direct (dashboard Supabase, SDK JS).
-- =====================================================

-- ── Activer RLS ─────────────────────────────────────────────
ALTER TABLE fonctionnaires         ENABLE ROW LEVEL SECURITY;
ALTER TABLE avancements            ENABLE ROW LEVEL SECURITY;
ALTER TABLE notations              ENABLE ROW LEVEL SECURITY;
ALTER TABLE sanctions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log              ENABLE ROW LEVEL SECURITY;

-- ── Helper : rôle du user connecté ──────────────────────────
CREATE OR REPLACE FUNCTION auth_role()
RETURNS text AS $$
  SELECT role FROM profiles
  WHERE auth_uuid = auth.uid()
  LIMIT 1;
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- ── fonctionnaires ───────────────────────────────────────────
CREATE POLICY "rh_directeur_all" ON fonctionnaires
  FOR ALL
  USING (auth_role() IN ('rh', 'directeur'));

CREATE POLICY "fonctionnaire_own" ON fonctionnaires
  FOR SELECT
  USING (
    id = (SELECT fonctionnaire_id FROM profiles WHERE auth_uuid = auth.uid())
  );

-- ── avancements ─────────────────────────────────────────────
CREATE POLICY "rh_directeur_all" ON avancements
  FOR ALL
  USING (auth_role() IN ('rh', 'directeur'));

-- ── notations ───────────────────────────────────────────────
CREATE POLICY "rh_directeur_all" ON notations
  FOR ALL
  USING (auth_role() IN ('rh', 'directeur'));

CREATE POLICY "fonctionnaire_own_notations" ON notations
  FOR SELECT
  USING (
    fonctionnaire_id = (SELECT fonctionnaire_id FROM profiles WHERE auth_uuid = auth.uid())
  );

-- ── sanctions ────────────────────────────────────────────────
CREATE POLICY "rh_directeur_all" ON sanctions
  FOR ALL
  USING (auth_role() IN ('rh', 'directeur'));

-- ── audit_log : lecture directeur uniquement ─────────────────
CREATE POLICY "directeur_read_audit" ON audit_log
  FOR SELECT
  USING (auth_role() = 'directeur');

CREATE POLICY "insert_audit_service_role" ON audit_log
  FOR INSERT
  WITH CHECK (true); -- Laravel insère via service_role key
