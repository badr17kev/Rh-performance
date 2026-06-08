import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import api from "../services/api";
import { 
  FiMail, FiLock, FiEye, FiEyeOff, FiInfo, 
  FiUsers, FiTrendingUp, FiStar, FiShield, FiBriefcase
} from "react-icons/fi";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError("Identifiants incorrects. Veuillez réessayer.");
        setLoading(false);
        return;
      }

      // Supabase persists the session internally – no manual token storage needed.

      // Fetch user profile to redirect correctly
      try {
        const response = await api.get("/moi");
        const role = response.data.data?.role || response.data.role;
        
        if (role === 'directeur') {
          navigate('/dashboard-directeur');
        } else if (role === 'rh') {
          navigate('/dashboard-rh');
        } else {
          // fonctionnaire or any other role → personal space
          navigate('/mon-espace');
        }
      } catch (apiError) {
        console.error("Failed to fetch user profile", apiError);
        navigate('/mon-espace'); // Fallback to safest non-admin route
      }
    } catch (err) {
      setError("Une erreur inattendue s'est produite.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      
      {/* Left Side - Branding (Solid Blue) */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary-700 text-white flex-col justify-between p-12 lg:p-20 relative overflow-hidden">
        {/* Abstract shapes for design */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-24">
            <div className="w-10 h-10 bg-white/10 rounded flex items-center justify-center border border-white/20">
              <FiBriefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-sm leading-tight">Commune de Larache</h1>
              <p className="text-primary-200 text-[10px] tracking-widest uppercase">Portail Ressources Humaines</p>
            </div>
          </div>

          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-6">Bienvenue sur le Portail RH</h2>
            <p className="text-primary-100 mb-12 leading-relaxed text-sm">
              Accédez à votre espace professionnel pour gérer votre carrière, consulter vos documents administratifs et suivre vos évaluations annuelles en toute transparence.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center border border-white/10">
                  <FiUsers className="w-5 h-5 text-primary-200" />
                </div>
                <span className="font-medium text-sm text-white/90">Gestion des fonctionnaires</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center border border-white/10">
                  <FiTrendingUp className="w-5 h-5 text-primary-200" />
                </div>
                <span className="font-medium text-sm text-white/90">Suivi des avancements</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center border border-white/10">
                  <FiStar className="w-5 h-5 text-primary-200" />
                </div>
                <span className="font-medium text-sm text-white/90">Notations annuelles</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center border border-white/10">
                  <FiShield className="w-5 h-5 text-primary-200" />
                </div>
                <span className="font-medium text-sm text-white/90">Accès sécurisé par rôle</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-primary-300 text-xs font-medium">
          © {new Date().getFullYear()} Commune de Larache — Tous droits réservés
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-white">
        <div className="w-full max-w-[400px]">
          
          {/* Mobile Header (Hidden on Desktop) */}
          <div className="flex items-center gap-3 mb-12 lg:hidden">
            <div className="w-10 h-10 bg-primary-600 rounded flex items-center justify-center">
              <FiBriefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-sm leading-tight">Commune de Larache</h1>
              <p className="text-primary-600 text-[10px] tracking-widest uppercase">Portail RH</p>
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Connexion</h2>
            <p className="text-slate-500 text-sm">Entrez vos identifiants pour accéder à votre espace</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600 flex items-start gap-3">
              <FiInfo className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Email ou matricule</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@larache.ma ou 1961XXX"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors placeholder:text-slate-300 text-slate-800"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Mot de passe</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors placeholder:text-slate-300 text-slate-800"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between text-sm pt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input type="checkbox" className="peer appearance-none w-4 h-4 border border-slate-300 rounded bg-white checked:bg-primary-600 checked:border-primary-600 transition-colors cursor-pointer" />
                  <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 14 14" fill="none">
                    <path d="M3 8L6 11L11 3.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"></path>
                  </svg>
                </div>
                <span className="text-slate-600 group-hover:text-slate-800 transition-colors">Se souvenir de moi</span>
              </label>
              <a href="#" className="font-semibold text-primary-600 hover:text-primary-700 transition-colors">Mot de passe oublié ?</a>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-primary-500/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5"
              >
                {loading ? "Connexion en cours..." : "Se connecter"}
                {!loading && <span className="font-light text-lg ml-1">→</span>}
              </button>
            </div>
            
          </form>

          {/* Quick Demo Access */}
          <div className="mt-8 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-slate-50 p-3.5 border-b border-slate-200 flex justify-between items-center">
               <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Accès Rapide (Démo)</span>
               <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
            </div>
            <div className="p-3 bg-white grid grid-cols-3 gap-2">
               <button 
                 type="button" 
                 onClick={() => navigate('/demo/directeur')} 
                 className="text-xs font-bold py-2 px-1 bg-slate-50 border border-slate-200 hover:border-primary-500 hover:text-primary-600 hover:bg-white rounded-lg transition-all"
               >
                 Directeur
               </button>
               <button 
                 type="button" 
                 onClick={() => navigate('/demo/rh')} 
                 className="text-xs font-bold py-2 px-1 bg-slate-50 border border-slate-200 hover:border-primary-500 hover:text-primary-600 hover:bg-white rounded-lg transition-all"
               >
                 RH
               </button>
               <button 
                 type="button" 
                 onClick={() => navigate('/demo/fonctionnaire')} 
                 className="text-xs font-bold py-2 px-1 bg-slate-50 border border-slate-200 hover:border-primary-500 hover:text-primary-600 hover:bg-white rounded-lg transition-all truncate"
               >
                 Fonctionnaire
               </button>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-10">
            <div className="h-px bg-slate-200 flex-1"></div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Accès réservé au personnel</span>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>

          {/* Info Box */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-start gap-4">
            <div className="text-slate-400 shrink-0 mt-0.5">
              <FiInfo className="w-5 h-5" />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Les comptes sont créés par l'administrateur RH. Pour toute demande d'accès, contactez le service RH de la Commune de Larache.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
