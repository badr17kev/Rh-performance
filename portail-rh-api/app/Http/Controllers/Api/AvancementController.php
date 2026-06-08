<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAvancementRequest;
use App\Http\Resources\AvancementResource;
use App\Models\Avancement;
use App\Models\Fonctionnaire;
use App\Services\AvancementEligibiliteService;
use Illuminate\Support\Str;

class AvancementController extends Controller
{
    public function __construct(private AvancementEligibiliteService $eligibilite) {}

    public function index(Fonctionnaire $fonctionnaire)
    {
        return AvancementResource::collection($fonctionnaire->avancements()->latest()->get());
    }

    public function eligibles()
    {
        return FonctionnaireResource::collection($this->eligibilite->tousEligibles());
    }

    public function store(StoreAvancementRequest $request)
    {
        $f = Fonctionnaire::findOrFail($request->fonctionnaire_id);

        if (!$this->eligibilite->estEligible($f)) {
            return response()->json(['error' => 'Fonctionnaire non éligible.'], 422);
        }

        $profile = $request->get('_auth_profile');

        $avancement = Avancement::create([
            'id'             => Str::uuid(),
            'statut'         => 'proposé',
            'propose_par'    => $profile->id,
            'fonctionnaire_id' => $request->fonctionnaire_id,
            'echelon_actuel' => $request->echelon_avant,
            'nouvel_echelon' => $request->echelon_apres,
            'date_effet'     => $request->date_effet,
        ]);

        return new AvancementResource($avancement);
    }

    public function show(Avancement $avancement)
    {
        return new AvancementResource($avancement);
    }

    public function valider(Avancement $avancement)
    {
        $this->authorize('valider', $avancement);

        if ($avancement->statut !== 'proposé') {
            return response()->json(['error' => 'Statut invalide.'], 422);
        }

        $profile = request()->get('_auth_profile');

        $avancement->update([
            'statut'     => 'validé',
            'valide_par' => $profile->id,
        ]);

        // Mettre à jour l'échelon du fonctionnaire
        $avancement->fonctionnaire->update(['echelon' => $avancement->nouvel_echelon]);

        return new AvancementResource($avancement);
    }

    public function rejeter(Avancement $avancement)
    {
        $this->authorize('rejeter', $avancement);
        $avancement->update(['statut' => 'rejeté']);
        return new AvancementResource($avancement);
    }

    public function globalIndex()
    {
        $query = Avancement::with('fonctionnaire')
            ->latest('date_decision');

        if ($search = request('search')) {
            $query->whereHas('fonctionnaire', function($q) use ($search) {
                $q->where('nom', 'like', "%{$search}%")
                  ->orWhere('prenom', 'like', "%{$search}%")
                  ->orWhere('matricule', 'like', "%{$search}%");
            });
        }

        return AvancementResource::collection($query->paginate(20));
    }

    public function stats()
    {
        $now = now();
        $thirtyDaysFromNow = now()->addDays(30);

        // A traiter: status is 'proposé' (or we'll count eligible that need processing soon)
        // Since we don't have a strict deadline column, let's just use proposed for 'A traiter'
        $aTraiter = Avancement::where('statut', 'proposé')->count();
        
        // En cours
        $enCours = Avancement::where('statut', 'en_attente')->count(); // Assuming en_attente exists, or just use proposé
        
        // Validés this year
        $valides = Avancement::where('statut', 'validé')
            ->whereYear('date_decision', $now->year)
            ->count();

        // Bloqués
        $bloques = Avancement::where('statut', 'bloqué')->orWhere('statut', 'rejeté')->count();

        return response()->json([
            'a_traiter' => $aTraiter,
            'en_cours' => $enCours,
            'valides' => $valides,
            'bloques' => $bloques,
        ]);
    }
}
