<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreNotationRequest;
use App\Http\Resources\NotationResource;
use App\Models\Fonctionnaire;
use App\Models\Notation;
use Illuminate\Support\Str;

class NotationController extends Controller
{
    public function index(Fonctionnaire $fonctionnaire)
    {
        return NotationResource::collection($fonctionnaire->notations()->latest('annee')->get());
    }

    public function store(StoreNotationRequest $request)
    {
        $profile = $request->get('_auth_profile');

        $notation = Notation::create([
            'id'       => Str::uuid(),
            'statut'   => 'brouillon',
            'saisi_par'=> $profile->id,
            ...$request->validated(),
        ]);

        return new NotationResource($notation);
    }

    public function show(Notation $notation)
    {
        return new NotationResource($notation);
    }

    public function valider(Notation $notation)
    {
        $this->authorize('valider', $notation);

        if ($notation->statut !== 'soumis') {
            return response()->json(['error' => 'La notation doit être soumise avant validation.'], 422);
        }

        $notation->update([
            'statut'    => 'validé',
            'valide_par'=> request()->get('_auth_profile')->id,
        ]);

        return new NotationResource($notation);
    }

    public function soumettre(Notation $notation)
    {
        // Only the creator or an authorized RH should submit
        if ($notation->statut !== 'brouillon') {
            return response()->json(['error' => 'La notation doit être en brouillon pour être soumise.'], 422);
        }

        $notation->update([
            'statut' => 'soumis',
        ]);

        return new NotationResource($notation);
    }



    public function rejeter(Notation $notation)
    {
        $this->authorize('rejeter', $notation);
        $notation->update(['statut' => 'rejeté']);
        return new NotationResource($notation);
    }

    public function globalIndex()
    {
        $query = Notation::with(['fonctionnaire.service', 'fonctionnaire.poste'])
            ->latest('created_at');

        if ($search = request('search')) {
            $query->whereHas('fonctionnaire', function($q) use ($search) {
                $q->where('nom', 'like', "%{$search}%")
                  ->orWhere('prenom', 'like', "%{$search}%")
                  ->orWhere('matricule', 'like', "%{$search}%");
            });
        }

        return NotationResource::collection($query->paginate(20));
    }

    public function stats()
    {
        // Average score
        $moyenneGenerale = Notation::whereNotNull('note')->avg('note');

        // Top Service calculation (average note by service)
        $topService = \DB::table('notations')
            ->join('fonctionnaires', 'notations.fonctionnaire_id', '=', 'fonctionnaires.id')
            ->join('services', 'fonctionnaires.service_id', '=', 'services.id')
            ->select('services.nom', \DB::raw('AVG(notations.note) as avg_note'))
            ->whereNotNull('notations.note')
            ->groupBy('services.id', 'services.nom')
            ->orderByDesc('avg_note')
            ->first();

        // Actions required (brouillon or en attente)
        $actionsRequises = Notation::whereIn('statut', ['brouillon', 'soumis'])->count();
        // Total saisies
        $totalSaisis = Notation::whereNotNull('note')->count();
        $totalNotations = Notation::count();

        return response()->json([
            'moyenne_generale' => round($moyenneGenerale, 1) ?? 0,
            'top_service' => $topService ? [
                'nom' => $topService->nom,
                'avg_note' => round($topService->avg_note, 1)
            ] : null,
            'actions_requises' => $actionsRequises,
            'total_saisis' => $totalSaisis,
            'total_notations' => $totalNotations,
        ]);
    }
}
