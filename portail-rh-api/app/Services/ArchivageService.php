<?php

namespace App\Services;

use App\Models\Fonctionnaire;
use App\Models\Profile;
use Illuminate\Support\Facades\DB;

class ArchivageService
{
    /**
     * Archive un fonctionnaire :
     * - désactive son accès auth (profile)
     * - annule ses avancements en attente
     * - conserve tout l'historique (pas de suppression)
     */
    public function archiver(Fonctionnaire $f, string $motif = null): void
    {
        DB::transaction(function () use ($f, $motif) {

            // 1. Marquer le fonctionnaire comme archivé
            $f->update([
                'position_admin' => 'archive',
                'statut'         => 'archive',
            ]);

            // 2. Désactiver le profil auth (sans le supprimer)
            Profile::where('fonctionnaire_id', $f->id)
                ->update(['role' => 'archivé']);

            // 3. Annuler les avancements proposés non encore validés
            $f->avancements()
                ->where('statut', 'proposé')
                ->update(['statut' => 'annulé']);

            // 4. Mettre les notations en brouillon en "annulé" si non validées
            $f->notations()
                ->whereIn('statut', ['brouillon', 'soumis'])
                ->update(['statut' => 'rejeté']);
        });
    }

    /**
     * Désarchive (réactivation possible si besoin futur).
     */
    public function desarchiver(Fonctionnaire $f, string $nouveauRole = 'fonctionnaire'): void
    {
        DB::transaction(function () use ($f, $nouveauRole) {
            $f->update([
                'position_admin' => 'activite',
                'statut'         => 'actif',
            ]);

            Profile::where('fonctionnaire_id', $f->id)
                ->update(['role' => $nouveauRole]);
        });
    }
}
