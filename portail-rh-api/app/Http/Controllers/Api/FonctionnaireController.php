<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreFonctionnaireRequest;
use App\Http\Requests\UpdateFonctionnaireRequest;
use App\Http\Resources\FonctionnaireResource;
use App\Http\Resources\FonctionnaireCollection;
use App\Models\Fonctionnaire;
use App\Services\ArchivageService;
use Illuminate\Support\Str;

class FonctionnaireController extends Controller
{
    public function __construct(private ArchivageService $archivage) {}

    public function index()
    {
        $query = Fonctionnaire::with(['service', 'poste', 'notations', 'avancements', 'sanctions'])
            ->where('statut', 'actif');

        if ($search = request('search')) {
            $query->where(function($q) use ($search) {
                $q->where('nom', 'like', "%{$search}%")
                  ->orWhere('prenom', 'like', "%{$search}%")
                  ->orWhere('matricule', 'like', "%{$search}%");
            });
        }

        return new FonctionnaireCollection($query->paginate(20));
    }

    public function store(StoreFonctionnaireRequest $request)
    {
        $f = Fonctionnaire::create([
            'id' => Str::uuid(),
            ...$request->validated(),
        ]);

        return new FonctionnaireResource($f->load(['service', 'poste']));
    }

    public function show(Fonctionnaire $fonctionnaire)
    {
        return new FonctionnaireResource(
            $fonctionnaire->load(['service', 'poste', 'notations', 'avancements', 'sanctions'])
        );
    }

    public function update(UpdateFonctionnaireRequest $request, Fonctionnaire $fonctionnaire)
    {
        $this->authorize('update', $fonctionnaire);
        $fonctionnaire->update($request->validated());
        return new FonctionnaireResource($fonctionnaire->load(['service', 'poste']));
    }

    public function destroy(Fonctionnaire $fonctionnaire)
    {
        $this->authorize('delete', $fonctionnaire);
        $fonctionnaire->delete(); // SoftDelete
        return response()->json(null, 204);
    }

    public function archiver(Fonctionnaire $fonctionnaire)
    {
        $this->authorize('archiver', $fonctionnaire);
        $this->archivage->archiver($fonctionnaire);
        return response()->json(['message' => 'Fonctionnaire archivé.']);
    }

    public function moi()
    {
        $profile = request()->get('_auth_profile');
        
        if (!$profile->fonctionnaire_id) {
            return response()->json([
                'data' => [
                    'id' => $profile->id,
                    'role' => $profile->role,
                    'nom' => 'Admin (' . ucfirst($profile->role) . ')',
                    'prenom' => '',
                    'is_admin_only' => true
                ]
            ]);
        }

        $f = Fonctionnaire::with(['service', 'poste', 'notations', 'avancements', 'sanctions', 'profile'])
            ->findOrFail($profile->fonctionnaire_id);

        return new FonctionnaireResource($f);
    }
}
