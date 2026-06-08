import { useState, useEffect } from "react";
import { FiUser, FiSettings, FiShield, FiMail, FiPhone, FiBriefcase, FiLock, FiLogOut } from "react-icons/fi";
import { supabase } from "../lib/supabase";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Profil() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        
        // Use user profile data from API
        const res = await api.get("/moi");
        setUser({
          ...res.data.data,
          email: session.user.email,
          role: res.data.data?.role || res.data.role || "Admin",
          last_sign_in: session.user.last_sign_in_at
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-full text-slate-500 font-medium animate-pulse">Chargement de votre profil...</div>;
  }

  const roleName = user?.role === "directeur" ? "Directeur Général" : 
                   user?.role === "rh" ? "Ressources Humaines" : "Agent";

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">
          Mon <span className="text-primary-600">Profil</span>
        </h1>
        <p className="text-slate-500 font-medium">
          Gérez vos informations personnelles et vos paramètres de sécurité.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-primary-600 to-primary-800"></div>
        
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end -mt-12 mb-8">
            <div className="w-24 h-24 rounded-2xl bg-white border-4 border-white shadow-lg flex items-center justify-center text-3xl font-bold text-primary-600">
              {user?.prenom?.[0] || ""}{user?.nom?.[0] || ""}
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg shadow-sm transition-colors">
              <FiSettings /> Paramètres
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">{user?.prenom} {user?.nom}</h2>
            <div className="flex items-center gap-3 mt-2 text-slate-500 font-medium">
              <span className="flex items-center gap-1.5"><FiBriefcase className="w-4 h-4" /> {roleName}</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><FiShield className="w-4 h-4 text-emerald-500" /> Accès Autorisé</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Informations de Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mt-0.5">
                    <FiMail />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Adresse Email</div>
                    <div className="text-sm font-semibold text-slate-800">{user?.email || "Non renseigné"}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mt-0.5">
                    <FiPhone />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Téléphone</div>
                    <div className="text-sm font-semibold text-slate-800">{user?.telephone || "Non renseigné"}</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Sécurité du Compte</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mt-0.5">
                    <FiLock />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Mot de passe</div>
                    <div className="text-sm font-semibold text-slate-800">Dernière modification il y a 3 mois</div>
                    <button className="text-xs font-bold text-primary-600 hover:text-primary-700 mt-1">Modifier le mot de passe</button>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mt-0.5">
                    <FiShield />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Dernière connexion</div>
                    <div className="text-sm font-semibold text-slate-800">
                      {user?.last_sign_in ? new Date(user.last_sign_in).toLocaleString('fr-FR') : "Aujourd'hui"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-2.5 bg-red-50 text-red-600 hover:bg-red-100 font-bold rounded-xl transition-colors"
        >
          <FiLogOut />
          Déconnexion Sécurisée
        </button>
      </div>

    </div>
  );
}
