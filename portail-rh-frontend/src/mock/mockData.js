// mockData.js
// Generates realistic mock data for the demo mode

const generateId = () => Math.random().toString(36).substring(2, 15);

const prenomsM = ["Mohammed", "Hassan", "Youssef", "Karim", "Omar", "Tariq", "Mehdi", "Amine", "Said", "Adil", "Rachid", "Khalid"];
const prenomsF = ["Fatima", "Khadija", "Amina", "Nadia", "Samira", "Sanaa", "Meryem", "Asmae", "Bouchra", "Imane", "Salma", "Leila"];
const noms = ["Alaoui", "Benali", "El Amrani", "Chraibi", "Tahiri", "Mansouri", "Tazi", "Idrissi", "El Fassi", "Ouazzani", "Zahiri", "Naciri", "Lahlou", "Bennani"];

const services = [
  { id: 1, nom: "Service de l'Urbanisme", code: "URB" },
  { id: 2, nom: "Service de l'État Civil", code: "ETC" },
  { id: 3, nom: "Service Technique", code: "TECH" },
  { id: 4, nom: "Ressources Humaines", code: "RH" },
  { id: 5, nom: "Service Financier", code: "FIN" },
  { id: 6, nom: "Police Administrative", code: "POL" },
  { id: 7, nom: "Affaires Culturelles", code: "CULT" }
];

const grades = ["Administrateur 1er grade", "Administrateur 2ème grade", "Administrateur 3ème grade", "Technicien 1er grade", "Technicien 2ème grade", "Ingénieur d'État", "Rédacteur"];

const randomDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const generateMockFonctionnaires = (count = 350) => {
  const fonctionnaires = [];
  
  for (let i = 0; i < count; i++) {
    const isMale = Math.random() > 0.4;
    const prenom = isMale ? randomElement(prenomsM) : randomElement(prenomsF);
    const nom = randomElement(noms);
    const service = randomElement(services);
    const grade = randomElement(grades);
    
    // Ages between 24 and 61
    const age = randomInt(24, 61);
    const birthYear = new Date().getFullYear() - age;
    const date_naissance = new Date(birthYear, randomInt(0, 11), randomInt(1, 28)).toISOString();
    
    // Recrutement between age 22 and 35
    const anneeRecrutement = birthYear + randomInt(22, Math.min(age, 35));
    const date_recrutement = new Date(anneeRecrutement, randomInt(0, 11), randomInt(1, 28)).toISOString();
    
    const echelon = randomInt(1, 10);
    const type_emploi = Math.random() > 0.8 ? "MI" : "IM";
    
    const notations = [];
    // Generate notations for the last 3 years
    for (let year = 2021; year <= 2023; year++) {
      if (year >= anneeRecrutement) {
        notations.push({
          id: generateId(),
          annee: year,
          note_definitive: (Math.random() * 4 + 16).toFixed(1), // 16 to 20
          note_proposee: (Math.random() * 4 + 16).toFixed(1),
          statut: 'validé',
          appreciation: 'Bon travail globalement.'
        });
      }
    }

    const avancements = [];
    if (echelon > 1) {
        avancements.push({
            id: generateId(),
            echelon_avant: echelon - 1,
            echelon_apres: echelon,
            date_effet: randomDate(new Date(anneeRecrutement, 0, 1), new Date()),
            statut: 'validé'
        });
    }

    fonctionnaires.push({
      id: generateId(),
      matricule: `M${String(i + 1000).padStart(5, '0')}`,
      cin: `L${randomInt(100000, 999999)}`,
      nom,
      prenom,
      genre: isMale ? 'M' : 'F',
      date_naissance,
      date_recrutement,
      service,
      poste: { titre: grade, grade: grade },
      cadre: grade,
      grade,
      echelon,
      type_emploi,
      statut: 'actif',
      notations,
      avancements,
      sanctions: []
    });
  }
  
  return fonctionnaires;
};

export const MOCK_DB = {
    fonctionnaires: generateMockFonctionnaires(350),
    services: services
};
