import MockAdapter from 'axios-mock-adapter';
import api from '../services/api';
import { MOCK_DB } from './mockData';

const mock = new MockAdapter(api, { delayResponse: 500 });

export const enableMockApi = (role) => {
  console.warn("DEMO MODE ENABLED: Intercepting API calls with mock data.");

  // Mock /moi
  mock.onGet('/moi').reply(() => {
    if (role === 'fonctionnaire') {
      const f = MOCK_DB.fonctionnaires[0];
      return [200, {
        data: {
          ...f,
          role: 'fonctionnaire'
        }
      }];
    }

    return [200, {
      data: {
        nom: "Demo",
        prenom: "User",
        role: role
      }
    }];
  });

  // Mock /dashboard
  mock.onGet('/dashboard').reply(() => {
    const total = MOCK_DB.fonctionnaires.length;
    const im = MOCK_DB.fonctionnaires.filter(f => f.type_emploi === 'IM').length;
    const mi = MOCK_DB.fonctionnaires.filter(f => f.type_emploi === 'MI').length;
    
    return [200, {
      total_fonctionnaires: total,
      par_type: { IM: im, MI: mi },
      eligibles_avancement: 42,
      avancements_en_attente: 12,
      notations_a_valider: 38
    }];
  });

  // Mock /statistiques/overview
  mock.onGet('/statistiques/overview').reply(() => {
    return [200, {
      overview: {
        effectif_total: MOCK_DB.fonctionnaires.length,
        age_moyen: 45.2,
        anciennete_moyenne: 16.4,
        taux_encadrement: 18.5,
        retraites_12m: 8,
        avancements_attente: 12,
        notations_non_soumises: 20,
        sanctions_actives: 2
      }
    }];
  });

  // Mock /statistiques/demographie
  mock.onGet('/statistiques/demographie').reply(() => {
    const femmes = MOCK_DB.fonctionnaires.filter(f => f.genre === 'F').length;
    const total = MOCK_DB.fonctionnaires.length;
    const pct = Math.round((femmes / total) * 100);
    
    return [200, {
      age_moyen: 45.2,
      age_median: 46,
      pct_femmes: pct,
      anciennete_moyenne: 16.4,
      sexe_repartition: {
        hommes: { count: total - femmes, pct: 100 - pct },
        femmes: { count: femmes, pct: pct }
      },
      tranches_age: [
        { label: '20-30 ans', count: 25 },
        { label: '30-40 ans', count: 85 },
        { label: '40-50 ans', count: 140 },
        { label: '50-60 ans', count: 100 }
      ],
      anciennete_tranches: [
        { label: '<5y', count: 40 },
        { label: '5-10y', count: 60 },
        { label: '10-20y', count: 110 },
        { label: '20-30y', count: 140 }
      ]
    }];
  });

  // Mock /fonctionnaires list
  mock.onGet('/fonctionnaires').reply((config) => {
    // Simple pagination mock
    const params = config.params || {};
    let data = [...MOCK_DB.fonctionnaires];
    if (params.search) {
        const s = params.search.toLowerCase();
        data = data.filter(f => f.nom.toLowerCase().includes(s) || f.prenom.toLowerCase().includes(s) || f.matricule.toLowerCase().includes(s));
    }
    const page = params.page || 1;
    const perPage = 20;
    const start = (page - 1) * perPage;
    
    return [200, {
      data: data.slice(start, start + perPage),
      meta: {
        current_page: page,
        last_page: Math.ceil(data.length / perPage),
        total: data.length,
        per_page: perPage
      }
    }];
  });

  // Mock /fonctionnaires/:id
  mock.onGet(/\/fonctionnaires\/[a-zA-Z0-9-]+/).reply((config) => {
    const id = config.url.split('/').pop();
    const f = MOCK_DB.fonctionnaires.find(x => x.id === id);
    if (f) return [200, { data: f }];
    return [404, { message: "Not found" }];
  });

  // Mocks pour Notations
  mock.onGet('/notations/stats').reply(() => [200, {
    total_saisis: 250,
    total_notations: 350,
    moyenne_generale: 14.5,
    top_service: { nom: 'Service Informatique', avg_note: 16.2 },
    actions_requises: 12
  }]);

  mock.onGet('/notations').reply(() => [200, {
    data: MOCK_DB.fonctionnaires.slice(0, 20).map(f => ({
      id: `not-${f.id}`,
      annee: 2024,
      note: 14,
      appreciation: 'Bon travail',
      statut: 'validé',
      fonctionnaire: f
    })),
    meta: { current_page: 1, last_page: 1, total: 20 }
  }]);

  // Mocks pour Avancements
  mock.onGet('/avancements/stats').reply(() => [200, {
    total_eligibles: 45,
    en_attente: 12,
    valides_annee: 33,
    repart_types: { echelon: 45, grade: 0 }
  }]);

  mock.onGet(/\/avancements.*/).reply(() => [200, {
    data: MOCK_DB.fonctionnaires.slice(0, 20).map(f => ({
      id: `avc-${f.id}`,
      type: 'echelon',
      date_effet: '2024-01-01',
      statut: 'en_attente',
      echelon_avant: f.echelon,
      echelon_apres: (f.echelon || 0) + 1,
      fonctionnaire: f
    })),
    meta: { current_page: 1, last_page: 1, total: 20 }
  }]);

  // Mocks Statistiques Additionnelles
  mock.onGet('/statistiques/notations').reply(() => [200, {
    labels: ['Service Info', 'Service RH', 'Finance'],
    datasets: [{ data: [16, 14, 15] }]
  }]);

  mock.onGet('/statistiques/repartition').reply(() => [200, {
    labels: ['Cadre A', 'Cadre B', 'Cadre C'],
    datasets: [{ data: [30, 50, 20] }]
  }]);

  // Mocks Validations & Audit
  mock.onGet('/validations/en-attente').reply(() => [200, { notations: [], avancements: [] }]);
  mock.onGet('/audit/logs').reply(() => [200, { data: [], meta: { current_page: 1, last_page: 1, total: 0 } }]);

  // Pass through anything else -> Return 200 instead of crashing to backend
  mock.onAny().reply(() => [200, { data: [] }]);
};

export const disableMockApi = () => {
  mock.restore();
};
