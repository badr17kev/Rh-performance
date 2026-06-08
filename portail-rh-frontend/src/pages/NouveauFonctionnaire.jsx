import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiBriefcase, FiAlertTriangle, FiTrash2, FiSave, FiBell } from "react-icons/fi";
import api from "../services/api";

export default function NouveauFonctionnaire() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState([]);
  const [postes, setPostes] = useState([]);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    cin: "",
    date_naissance: "",
    telephone: "",
    email: "",
    cadre: "Administratif",
    grade: "Administrateur",
    echelle: "10",
    echelon: "5",
    indice: "340",
    date_recrutement: "",
    service_id: "",
    poste_id: "",
    // Default hidden required fields for backend
    type_emploi: "MI",
    situation_administrative: "Actif"
  });

  const [matricule, setMatricule] = useState("");

  useEffect(() => {
    // Generate Matricule
    // Requirements: starts with 1961 + 3 random digits
    const randDigits = Math.floor(100 + Math.random() * 900);
    setMatricule(`1961${randDigits}`);

    // Fetch reference data for dropdowns
    const fetchRefs = async () => {
      try {
        const [servRes, postRes] = await Promise.all([
          api.get("/services"),
          api.get("/postes")
        ]);
        setServices(servRes.data);
        setPostes(postRes.data);
      } catch (err) {
        console.error("Failed to load dropdown data", err);
      }
    };
    fetchRefs();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        matricule: matricule
      };
      
      const res = await api.post("/fonctionnaires", payload);
      // Redirect to detail page
      navigate(`/fonctionnaire/${res.data.data.id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Une erreur s'est produite lors de la sauvegarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Link to="/fonctionnaires" className="text-slate-500 hover:text-primary-600">Fonctionnaires</Link>
          <span className="text-slate-400">&gt;</span>
          <span className="text-primary-700">Nouveau fonctionnaire</span>
        </div>
        <div className="flex items-center gap-4 text-slate-500">
          <button className="hover:text-primary-600"><FiBell className="w-5 h-5" /></button>
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Admin+Centrale&background=106A98&color=fff" alt="User" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6 pb-24">
          
          {/* Identité civile */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-2 text-primary-600 font-bold mb-6 border-b border-slate-100 pb-4">
              <FiUser className="w-5 h-5" />
              <span>Identité civile</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nom <span className="text-red-500">*</span></label>
                <input required type="text" name="nom" value={formData.nom} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Prénom <span className="text-red-500">*</span></label>
                <input required type="text" name="prenom" value={formData.prenom} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">CIN <span className="text-red-500">*</span></label>
                <input required type="text" name="cin" value={formData.cin} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date de naissance <span className="text-red-500">*</span></label>
                <input required type="date" name="date_naissance" value={formData.date_naissance} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email professionnel</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
              </div>
            </div>
          </div>

          {/* Position administrative */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-2 text-primary-600 font-bold mb-6 border-b border-slate-100 pb-4">
              <FiBriefcase className="w-5 h-5" />
              <span>Position administrative</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Cadre <span className="text-red-500">*</span></label>
                <select name="cadre" value={formData.cadre} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800">
                  <option value="Administratif">Administratif</option>
                  <option value="Technique">Technique</option>
                  <option value="Médical">Médical</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Grade <span className="text-red-500">*</span></label>
                <select name="grade" value={formData.grade} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800">
                  <option value="Administrateur">Administrateur</option>
                  <option value="Ingénieur">Ingénieur</option>
                  <option value="Technicien">Technicien</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Échelle <span className="text-red-500">*</span></label>
                <select name="echelle" value={formData.echelle} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800">
                  <option value="10">10</option>
                  <option value="11">11</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Échelon <span className="text-red-500">*</span></label>
                <input required type="number" name="echelon" value={formData.echelon} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
                <p className="text-[10px] text-slate-400 mt-1">Automatiquement mis à jour après promotion</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Indice</label>
                <input readOnly type="text" value={formData.indice} className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed" />
                <p className="text-[10px] text-slate-400 mt-1 italic">Valeur indiciaire fixe</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date recrutement <span className="text-red-500">*</span></label>
                <input required type="date" name="date_recrutement" value={formData.date_recrutement} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Service <span className="text-red-500">*</span></label>
                <select required name="service_id" value={formData.service_id} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800">
                  <option value="">Sélectionnez un service...</option>
                  {services.map(s => (
                    <option key={s.id} value={s.id}>{s.nom}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Poste de responsabilité <span className="text-red-500">*</span></label>
                <select required name="poste_id" value={formData.poste_id} onChange={handleChange} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-slate-800">
                  <option value="">Sélectionnez un poste...</option>
                  {postes.map(p => (
                    <option key={p.id} value={p.id}>{p.intitule}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Generated Matricule Area */}
            <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary-600">
                  <FiBriefcase className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-600">Matricule généré : </span>
                  <span className="text-lg font-bold tracking-widest text-primary-700">{matricule}</span>
                </div>
              </div>
              <span className="text-xs italic text-primary-400">Généré selon l'ordre chronologique</span>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="bg-white border-t border-slate-200 px-8 py-4 flex items-center justify-between shrink-0 absolute bottom-0 right-0 w-full lg:w-[calc(100%-18rem)] shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <FiAlertTriangle className="text-red-500" />
          <span>Les champs marqués <span className="text-red-500 font-bold">*</span> sont obligatoires</span>
        </div>
        
        {error && (
          <div className="text-sm text-red-600 font-bold bg-red-50 px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        <div className="flex items-center gap-4">
          <button type="button" onClick={() => navigate('/fonctionnaires')} className="px-6 py-2.5 border border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold rounded-lg transition-colors">
            Annuler
          </button>
          <button 
            type="button" 
            onClick={handleSubmit} 
            disabled={loading}
            className={`flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-lg shadow-sm hover:bg-primary-700 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Enregistrement...' : <><FiSave /> Enregistrer</>}
          </button>
        </div>
      </div>

    </div>
  );
}
