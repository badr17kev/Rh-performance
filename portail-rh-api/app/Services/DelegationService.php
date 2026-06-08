<?php

namespace App\Services;

use App\Models\Delegation;
use App\Models\Profile;
use Carbon\Carbon;
use Illuminate\Support\Str;

class DelegationService
{
    /**
     * Crée une délégation directeur → RH.
     * Une seule active à la fois — désactive les précédentes automatiquement.
     */
    public function deleguer(
        string $delegantId,
        string $delegataireId,
        Carbon $dateDebut,
        Carbon $dateFin
    ): Delegation {
        // Désactiver toute délégation active du même délégant
        Delegation::where('directeur_id', $delegantId)
            ->where('actif', true)
            ->update(['actif' => false]);

        return Delegation::create([
            'id'           => Str::uuid(),
            'directeur_id' => $delegantId,
            'delegue_id'   => $delegataireId,
            'date_debut'   => $dateDebut,
            'date_fin'     => $dateFin,
            'actif'        => true,
        ]);
    }

    /**
     * Révoque la délégation active du directeur.
     */
    public function revoquer(string $delegantId): void
    {
        Delegation::where('directeur_id', $delegantId)
            ->where('actif', true)
            ->update(['actif' => false]);
    }

    /**
     * Vérifie si un profile a une délégation active (joue le rôle directeur).
     */
    public function aDelégationActive(string $profileId): bool
    {
        return Delegation::where('delegue_id', $profileId)
            ->where('actif', true)
            ->where('date_debut', '<=', Carbon::today())
            ->where('date_fin', '>=', Carbon::today())
            ->exists();
    }

    /**
     * Expire automatiquement les délégations dépassées.
     * À appeler via un scheduled command (Étape D.1).
     */
    public function expireAnciennes(): int
    {
        return Delegation::where('actif', true)
            ->where('date_fin', '<', Carbon::today())
            ->update(['actif' => false]);
    }
}
