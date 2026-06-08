import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMapPin, FiClock, FiDownload, FiUser, FiTrendingUp, FiStar, FiLock } from "react-icons/fi";
import api from "../services/api";

export default function Landing() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Fetch real stats to show on the public landing page!
    api.get("/statistiques/overview")
      .then(res => setStats(res.data.overview))
      .catch(err => console.error("Could not load stats", err));
  }, []);

  return (
    <div className="min-h-screen font-sans bg-slate-50 flex flex-col">
      
      {/* 1. HERO SECTION (Dark Background) */}
      <div 
        className="relative pt-6 pb-24 lg:pb-32 px-6 lg:px-20 bg-slate-900 bg-cover bg-center"
        style={{ backgroundImage: "linear-gradient(to right bottom, #0f172a, #1e293b, #334155)" }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          
          {/* Top Navbar */}
          <nav className="flex justify-between items-center mb-24">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20">
                <FiUser className="text-white w-5 h-5" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">Commune de Larache</h1>
                <p className="text-primary-200 text-xs tracking-widest uppercase">— PORTAIL RH</p>
              </div>
            </div>
            
            <div className="hidden md:flex gap-8 text-sm font-medium text-white/90">
              <a href="#" className="hover:text-white transition-colors">ACCUEIL</a>
              <a href="#" className="hover:text-white transition-colors">INFORMATIONS</a>
              <a href="#" className="hover:text-white transition-colors">ANNUAIRE</a>
              <a href="#" className="hover:text-white transition-colors">CONTACT</a>
            </div>

            <button 
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-lg"
            >
              <FiLock className="w-4 h-4" />
              ESPACE AGENT
            </button>
          </nav>

          {/* Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left side: Text */}
            <div className="text-white">
              <span className="inline-block py-1 px-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest mb-6 text-primary-100">
                • EXCELLENCE INSTITUTIONNELLE
              </span>
              <h2 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
                <span className="font-light">Gestion des</span> <br/>
                <i className="font-serif italic text-primary-300">ressources</i> <br/>
                humaines
              </h2>
              <p className="text-lg text-slate-300 max-w-md mb-10 leading-relaxed font-light">
                Le portail centralisé pour les agents de la Commune de Larache. 
                Accédez à vos services administratifs, gérez votre carrière et restez informé.
              </p>
              <div className="flex gap-4 mt-6">
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-3.5 rounded-lg font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Espace Agent
                </button>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-3.5 rounded-lg font-semibold transition-all">
                  En savoir plus
                </button>
              </div>
            </div>

            {/* Right side: Glassmorphism KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:pl-10">
              <div className="col-span-1 md:col-span-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xs font-bold text-primary-200 uppercase tracking-widest mb-2">Effectif Total</h3>
                <div className="text-5xl font-bold text-white flex items-end gap-3">
                  {stats?.effectif_total || 247} <span className="text-base font-medium text-slate-300 mb-2">Fonctionnaires</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xs font-bold text-primary-200 uppercase tracking-widest mb-2">Structure</h3>
                <div className="text-4xl font-bold text-white flex items-end gap-2">
                  12 <span className="text-sm font-medium text-slate-300 mb-1">Services</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xs font-bold text-primary-200 uppercase tracking-widest mb-2">Expérience</h3>
                <div className="text-4xl font-bold text-white flex items-end gap-2">
                  2003 <span className="text-sm font-medium text-slate-300 mb-1">Depuis</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. FEATURES SECTION (White Background) */}
      <div className="py-24 px-6 lg:px-20 bg-white z-20 relative -mt-8 rounded-t-[3rem] shadow-xl">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16">
            <h4 className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-4">Nos Outils Administratifs</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <h2 className="text-4xl font-light text-slate-800 leading-tight">
                Simplifiez vos démarches professionnelles grâce à nos <span className="font-bold">outils de gestion</span> dédiés.
              </h2>
              <p className="text-slate-500 leading-relaxed max-w-md lg:ml-auto">
                Une interface intuitive conçue pour la modernisation des processus territoriaux et l'accompagnement des agents.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Office Photo */}
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-2xl group h-96 lg:h-auto bg-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Office" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
                <h3 className="text-white text-2xl font-serif italic font-light max-w-xs leading-snug">
                  "L'excellence au service de l'administration."
                </h3>
              </div>
            </div>

            {/* Right: Feature Cards */}
            <div className="lg:col-span-7 flex flex-col justify-center gap-6">
              
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 flex items-start gap-6 hover:shadow-lg transition-shadow group cursor-pointer" onClick={() => navigate('/login')}>
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 shrink-0 group-hover:scale-110 transition-transform">
                  <FiUser className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Gestion du personnel</h3>
                  <p className="text-sm text-slate-500">Mise à jour de vos informations personnelles et dossiers administratifs numérisés.</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-all">
                  <span className="text-xs">→</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 flex items-start gap-6 hover:shadow-lg transition-shadow group cursor-pointer" onClick={() => navigate('/login')}>
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-500 shrink-0 group-hover:scale-110 transition-transform">
                  <FiTrendingUp className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Avancements</h3>
                  <p className="text-sm text-slate-500">Suivi de votre plan de carrière, promotions de grade et échelons selon la réglementation.</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500 transition-all">
                  <span className="text-xs">→</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 flex items-start gap-6 hover:shadow-lg transition-shadow group cursor-pointer" onClick={() => navigate('/login')}>
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-500 shrink-0 group-hover:scale-110 transition-transform">
                  <FiStar className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Notations annuelles</h3>
                  <p className="text-sm text-slate-500">Consultez vos rapports de performance annuelle et entretiens d'évaluation professionnelle.</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-blue-500 group-hover:text-white group-hover:border-blue-500 transition-all">
                  <span className="text-xs">→</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* 2.5 ABOUT LARACHE SECTION */}
      <div className="py-24 px-6 lg:px-20 bg-slate-50 border-t border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h4 className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-4">À propos de la ville</h4>
              <h2 className="text-4xl font-light text-slate-800 leading-tight mb-6">
                <span className="font-bold">Larache</span>, une cité historique tournée vers l'avenir.
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Située au nord-ouest du Maroc sur la côte atlantique, la ville de Larache se distingue par sa richesse patrimoniale (site antique de Lixus) et son dynamisme économique. En tant que carrefour stratégique, la Commune s'engage activement dans la modernisation de son administration pour offrir un service public d'excellence.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 font-bold text-xs">125K</div>
                  <div>
                    <h5 className="font-bold text-slate-800">Population</h5>
                    <p className="text-sm text-slate-500">Une agglomération en forte croissance urbaine et sociale.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 font-bold text-xs">AURA</div>
                  <div>
                    <h5 className="font-bold text-slate-800">Patrimoine Culturel</h5>
                    <p className="text-sm text-slate-500">Un héritage andalou et colonial unique, tourné vers l'océan.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&q=80&w=600" alt="Larache Architecture" className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8" />
              <img src="https://images.unsplash.com/photo-1553604620-3b102b4d13fa?auto=format&fit=crop&q=80&w=600" alt="Côte de Larache" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. INFO & FOOTER SECTION */}
      <div className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6 text-slate-800">
                <FiMapPin className="text-primary-600" />
                <h4 className="font-bold uppercase tracking-widest text-xs">Coordonnées</h4>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                Hôtel de Ville de Larache<br/>
                Place de la Libération, Larache<br/>
                Tél: +212 (0) 5 39 91 22 22
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6 text-slate-800">
                <FiClock className="text-primary-600" />
                <h4 className="font-bold uppercase tracking-widest text-xs">Horaires</h4>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Lun - Jeu: 08:30 — 16:30<br/>
                Ven: 08:30 — 12:00 / 14:30 — 16:30
              </p>
              <p className="text-sm font-semibold text-primary-600 italic">Accueil RH ouvert au public.</p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6 text-slate-800">
                <FiDownload className="text-primary-600" />
                <h4 className="font-bold uppercase tracking-widest text-xs">Téléchargements</h4>
              </div>
              <ul className="text-sm text-slate-500 space-y-2">
                <li><a href="#" className="hover:text-primary-600 transition-colors">Règlement intérieur</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Guide de l'agent 2024</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Formulaires types</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Graphic Wave / Bottom */}
      <div className="h-32 bg-slate-900 overflow-hidden relative flex-shrink-0">
         {/* Simple abstract curve with CSS to replace the wavy image for a clean look */}
         <div className="absolute top-0 left-0 right-0 h-px bg-white/10"></div>
         <div className="absolute -top-64 -left-64 w-[800px] h-[800px] rounded-full border border-white/5 opacity-20"></div>
         <div className="absolute top-12 right-12 w-[400px] h-[400px] rounded-full border border-white/5 opacity-20"></div>
         
         <div className="absolute inset-0 flex items-center justify-between px-6 lg:px-20 text-white/40 text-[10px] font-medium uppercase tracking-widest z-10">
           <div className="flex items-center gap-2">
             <div className="w-4 h-4 bg-white/10 rounded flex items-center justify-center"><FiUser className="w-2 h-2" /></div>
             Commune de Larache
           </div>
           <div className="hidden md:flex gap-6">
             <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
             <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
             <a href="#" className="hover:text-white transition-colors">Plan du site</a>
           </div>
           <div>© 2024 Commune de Larache</div>
         </div>
      </div>

    </div>
  );
}
