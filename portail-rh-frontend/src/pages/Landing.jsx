import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiSearch, FiPhone, FiMail, FiMapPin, FiChevronRight, FiFileText, FiTrendingUp, FiStar } from "react-icons/fi";
import api from "../services/api";

export default function Landing() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/statistiques/overview")
      .then(res => setStats(res.data.overview))
      .catch(err => console.error("Could not load stats", err));
  }, []);

  return (
    <div className="min-h-screen font-sans bg-white flex flex-col text-slate-800">
      
      {/* HEADER */}
      <header className="bg-white sticky top-0 z-50 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <img 
              src="/images/commune/image.png" 
              alt="Logo Commune" 
              className="h-12 w-auto object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' fill='%2300639e' viewBox='0 0 16 16'><path d='M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z'/></svg>";
              }}
            />
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg leading-none text-[#00639e]">Commune de Larache</h1>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Portail RH</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-700">
            <a href="#presentation" className="hover:text-[#00639e] border-b-2 border-transparent hover:border-[#00639e] pb-1 transition-all">LA COMMUNE</a>
            <a href="#services" className="hover:text-[#00639e] border-b-2 border-transparent hover:border-[#00639e] pb-1 transition-all">SERVICES</a>
            <a href="#top" className="hover:text-[#00639e] border-b-2 border-[#00639e] pb-1 transition-all text-[#00639e]">PORTAIL RH</a>
            <a href="#contact" className="hover:text-[#00639e] border-b-2 border-transparent hover:border-[#00639e] pb-1 transition-all">AIDE ET CONTACT</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
              <FiSearch className="w-5 h-5" />
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="bg-[#00639e] hover:bg-[#005282] text-white px-6 py-2.5 rounded-full text-sm font-bold transition-colors flex items-center gap-2 shadow-md"
            >
              <FiUser className="w-4 h-4" />
              SE CONNECTER
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="top" className="relative h-[60vh] min-h-[400px] w-full bg-slate-800 flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img 
          src="/images/commune/communeOutside.jpeg" 
          alt="Commune de Larache" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&q=80&w=1920"; }}
        />
        
        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Commune de Larache
          </h2>
          <p className="text-xl md:text-2xl text-white/90 font-light italic drop-shadow-md">
            Le Portail des Ressources Humaines
          </p>
        </div>

        {/* Carousel indicators (mock) */}
        <div className="absolute bottom-6 flex gap-2 z-10">
          <div className="w-3 h-3 rounded-full bg-white shadow-md"></div>
          <div className="w-3 h-3 rounded-full bg-white/40 shadow-md"></div>
        </div>
      </section>

      {/* ACTION BAR (3 Columns) */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3">
          
          <div onClick={() => navigate('/login')} className="flex items-center gap-4 p-8 bg-[#00639e] text-white cursor-pointer hover:bg-[#005282] transition-colors group">
            <div className="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center shrink-0 group-hover:border-white transition-colors">
              <FiUser className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">SE CONNECTER</h3>
              <p className="text-white/80 text-sm">Accéder à mon espace agent</p>
            </div>
          </div>

          <div onClick={() => navigate('/login')} className="flex items-center gap-4 p-8 bg-white border-r border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors group">
            <div className="w-14 h-14 rounded-full border-2 border-[#00639e]/30 text-[#00639e] flex items-center justify-center shrink-0 group-hover:border-[#00639e] transition-colors">
              <FiFileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#00639e]">MES DOCUMENTS</h3>
              <p className="text-slate-500 text-sm">Télécharger fiches et attestations</p>
            </div>
          </div>

          <a href="#presentation" className="flex items-center gap-4 p-8 bg-white cursor-pointer hover:bg-slate-50 transition-colors group block">
            <div className="w-14 h-14 rounded-full border-2 border-[#00639e]/30 text-[#00639e] flex items-center justify-center shrink-0 group-hover:border-[#00639e] transition-colors">
              <FiMapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#00639e]">S'INFORMER</h3>
              <p className="text-slate-500 text-sm">Actualités et règlements</p>
            </div>
          </a>

        </div>
      </section>

      {/* NOS SERVICES / MON PARCOURS */}
      <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-[#00639e] uppercase flex items-center gap-4">
            NOS SERVICES RH
            <div className="h-0.5 flex-1 bg-[#00639e] max-w-xs opacity-30"></div>
          </h2>
          <p className="text-slate-500 mt-2">Accédez à tous les services et infos pratiques selon votre situation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div onClick={() => navigate('/login')} className="group relative rounded-xl overflow-hidden h-72 cursor-pointer shadow-md hover:shadow-xl transition-shadow">
            <img 
              src="/images/commune/communeOutaide2.jpeg" 
              alt="Gestion du personnel" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1553604620-3b102b4d13fa?auto=format&fit=crop&q=80&w=600"; }}
            />
            <div className="absolute inset-0 bg-[#00639e]/50 group-hover:bg-[#00639e]/60 transition-colors mix-blend-multiply"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
              <h3 className="text-2xl font-bold uppercase tracking-widest drop-shadow-md">Gestion Admin</h3>
            </div>
          </div>

          {/* Card 2 */}
          <div onClick={() => navigate('/login')} className="group relative rounded-xl overflow-hidden h-72 cursor-pointer shadow-md hover:shadow-xl transition-shadow">
            <img 
              src="/images/commune/communeInside.jpeg" 
              alt="Avancements" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"; }}
            />
            <div className="absolute inset-0 bg-slate-600/40 group-hover:bg-slate-600/50 transition-colors mix-blend-multiply"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
              <h3 className="text-2xl font-bold uppercase tracking-widest drop-shadow-md">Avancements</h3>
            </div>
          </div>

          {/* Card 3 */}
          <div onClick={() => navigate('/login')} className="group relative rounded-xl overflow-hidden h-72 cursor-pointer shadow-md hover:shadow-xl transition-shadow">
            <img 
              src="/images/commune/communeOutside.jpeg" 
              alt="Notations" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&q=80&w=600"; }}
            />
            <div className="absolute inset-0 bg-slate-800/40 group-hover:bg-slate-800/50 transition-colors mix-blend-multiply"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
              <h3 className="text-2xl font-bold uppercase tracking-widest drop-shadow-md">Notations</h3>
            </div>
          </div>

        </div>
      </section>

      {/* INFORMATION TABLE SECTION */}
      <section id="presentation" className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-[#00639e] text-white py-4 px-6 border-b-4 border-slate-800">
              <h3 className="font-bold text-xl uppercase tracking-wide text-center">Présentation de l'organisme</h3>
            </div>
            <div className="p-8">
              <p className="text-slate-600 mb-8 text-center text-lg max-w-2xl mx-auto leading-relaxed">
                La commune constitue l'un des niveaux de l'organisation territoriale du Royaume. C'est une collectivité territoriale de droit public, dotée de la personnalité morale et de l'autonomie administrative et financière.
              </p>
              <table className="w-full text-base text-left border border-slate-200">
                <tbody>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-6 font-bold text-slate-800 bg-slate-50 w-1/3 border-r border-slate-200">Raison sociale</th>
                    <td className="py-4 px-6 text-slate-700">Commune de Larache</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-6 font-bold text-slate-800 bg-slate-50 border-r border-slate-200">Forme juridique</th>
                    <td className="py-4 px-6 text-slate-700">Collectivité Territoriale</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-6 font-bold text-slate-800 bg-slate-50 border-r border-slate-200">Secteur d'activité</th>
                    <td className="py-4 px-6 text-slate-700">Services publics</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-6 font-bold text-slate-800 bg-slate-50 border-r border-slate-200">Activités</th>
                    <td className="py-4 px-6 text-slate-700">Prestation des Services de Proximité</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-6 font-bold text-slate-800 bg-slate-50 border-r border-slate-200">Effectif</th>
                    <td className="py-4 px-6 text-[#00639e] font-bold">{stats?.effectif_total || 450} fonctionnaires</td>
                  </tr>
                  <tr className="">
                    <th className="py-4 px-6 font-bold text-slate-800 bg-slate-50 border-r border-slate-200">Crédit budgétaires (2022)</th>
                    <td className="py-4 px-6 text-slate-700">133.709.268.00 Dhs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#00639e] text-white pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Branding & Contact */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <FiMapPin className="text-[#00639e] w-6 h-6" />
                </div>
                Commune de Larache
              </h2>
              <div className="space-y-4 text-white/90 text-sm">
                <p className="flex gap-3">
                  <FiMapPin className="w-5 h-5 shrink-0 opacity-70" />
                  <span>Avenue d'Iris, Lotissement Maghreb El Jadid<br/>Larache - Maroc</span>
                </p>
                <p className="flex gap-3 items-center">
                  <FiPhone className="w-5 h-5 shrink-0 opacity-70" />
                  <span>0539 91 07 96</span>
                </p>
                <p className="flex gap-3 items-center">
                  <FiMail className="w-5 h-5 shrink-0 opacity-70" />
                  <a href="mailto:communelarache@menara.ma" className="hover:underline">communelarache@menara.ma</a>
                </p>
              </div>
            </div>

            {/* Links Column 1 */}
            <div>
              <h3 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Services RH</h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li><button onClick={() => navigate('/login')} className="hover:text-white hover:underline flex items-center gap-2 text-left"><FiChevronRight/> Charte des services</button></li>
                <li><button onClick={() => navigate('/login')} className="hover:text-white hover:underline flex items-center gap-2 text-left"><FiChevronRight/> Guides & Brochures</button></li>
                <li><button onClick={() => navigate('/login')} className="hover:text-white hover:underline flex items-center gap-2 text-left"><FiChevronRight/> Pièces à fournir</button></li>
                <li><button onClick={() => navigate('/login')} className="hover:text-white hover:underline flex items-center gap-2 text-left"><FiChevronRight/> Formulaires</button></li>
              </ul>
            </div>

            {/* Links Column 2 */}
            <div>
              <h3 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Portails</h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li><a href="http://Communelarache.ma" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline flex items-center gap-2"><FiChevronRight/> Site Officiel (Communelarache.ma)</a></li>
                <li><a href="#" className="hover:text-white hover:underline flex items-center gap-2"><FiChevronRight/> E-Services Citoyens</a></li>
                <li><a href="#" className="hover:text-white hover:underline flex items-center gap-2"><FiChevronRight/> Portail Partenaire</a></li>
                <li><a href="#" className="hover:text-white hover:underline flex items-center gap-2"><FiChevronRight/> Espace Fournisseurs</a></li>
              </ul>
            </div>

          </div>

          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/70">
            <p>© 2024 Commune de Larache. Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Mentions légales</a>
              <a href="#" className="hover:text-white">Plan du site</a>
              <a href="#" className="hover:text-white">Accessibilité</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
