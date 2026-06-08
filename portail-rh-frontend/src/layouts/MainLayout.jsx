import { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { 
  FiGrid, 
  FiUsers, 
  FiStar,
  FiTrendingUp, 
  FiBarChart2,
  FiUser,
  FiCheckCircle,
  FiShield,
  FiLogOut
} from "react-icons/fi";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function MainLayout() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [profile, setProfile] = useState({ nom: "", prenom: "", role: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/moi")
      .then(res => {
        const u = res.data.data;
        if (u.role === "fonctionnaire") {
          navigate("/mon-espace");
        } else {
          setProfile(u);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error("Failed to fetch profile", err);
        navigate("/login");
      });
  }, [navigate]);

  const handleLogout = async () => {
    await signOut();
    navigate("/login");
  };

  const location = useLocation();
  const isDemo = location.pathname.startsWith('/demo/');
  const roleStr = profile.role === "directeur" ? "directeur" : "rh";
  const basePath = isDemo ? `/demo/${roleStr}` : "";

  const navItems = profile.role === "directeur"
    ? [
        { name: "Dashboard Directeur", path: isDemo ? `${basePath}` : "/dashboard-directeur", icon: <FiGrid className="w-5 h-5" /> },
        { name: "Validations", path: `${basePath}/validations`, icon: <FiCheckCircle className="w-5 h-5" /> },
        { name: "Statistiques", path: `${basePath}/statistiques`, icon: <FiBarChart2 className="w-5 h-5" /> },
        { name: "Audit", path: `${basePath}/audit`, icon: <FiShield className="w-5 h-5" /> },
        { name: "Profil", path: `${basePath}/profil`, icon: <FiUser className="w-5 h-5" /> },
      ]
    : [
        { name: "Dashboard", path: isDemo ? `${basePath}` : "/dashboard-rh", icon: <FiGrid className="w-5 h-5" /> },
        { name: "Fonctionnaires", path: `${basePath}/fonctionnaires`, icon: <FiUsers className="w-5 h-5" /> },
        { name: "Notations", path: `${basePath}/notations`, icon: <FiStar className="w-5 h-5" /> },
        { name: "Avancements", path: `${basePath}/avancements`, icon: <FiTrendingUp className="w-5 h-5" /> },
        { name: "Statistiques", path: `${basePath}/statistiques`, icon: <FiBarChart2 className="w-5 h-5" /> },
        { name: "Profil", path: `${basePath}/profil`, icon: <FiUser className="w-5 h-5" /> },
      ];

  // Helper to get initials
  const getInitials = (nom, prenom) => {
    if (!nom && !prenom) return "JD"; // fallback
    return `${nom?.[0] || ""}${prenom?.[0] || ""}`.toUpperCase();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50 text-slate-500 font-medium">
        Chargement du portail...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Sidebar */}
      <aside className="w-72 bg-primary-600 text-white flex flex-col justify-between shrink-0">
        
        {/* Top Section: Logo & Nav */}
        <div>
          {/* Logo / Title */}
          <div className="px-8 pt-10 pb-10">
            <h1 className="text-xl font-bold tracking-wider leading-tight">PORTAIL RH</h1>
            <p className="text-xs text-primary-200 mt-1 uppercase tracking-widest font-medium">Commune de Larache</p>
          </div>

          {/* Navigation Links */}
          <nav className="px-4 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-xl transition-colors duration-200 font-medium ${
                    isActive 
                      ? "bg-white/10 text-white" 
                      : "text-primary-100 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Section: Profile */}
        <div className="p-4">
          <div className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-xl cursor-pointer">
            <div className="flex items-center gap-3">
              {/* Avatar Initials */}
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center font-bold text-sm">
                {getInitials(profile.nom, profile.prenom)}
              </div>
              {/* Name & Role */}
              <div className="flex flex-col">
                <span className="text-sm font-semibold truncate max-w-[120px]">
                  {profile.prenom} {profile.nom || "Jean Dupont"}
                </span>
                <span className="text-xs text-primary-200 capitalize">
                  {profile.role || "Directeur RH"}
                </span>
              </div>
            </div>
            {/* Settings/Logout Menu Trigger */}
            <button onClick={handleLogout} className="text-primary-200 hover:text-white p-2" title="Déconnexion">
              <FiLogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
}
