<?php

namespace App\Services;

use App\Models\Fonctionnaire;
use App\Models\GradeEchelonRef;
use Carbon\Carbon;

class AvancementEligibiliteService
{
    /**
     * Retourne true si le fonctionnaire peut prétendre à un avancement.
     */
    public function estEligible(Fonctionnaire $f): bool
    {
        $ref = $this->getRef($f);
        if (!$ref) return false;

        $dateEligible = $this->dateEligibilite($f, $ref->duree_minimale_ans);
        return Carbon::today()->gte($dateEligible);
    }

    /**
     * Date à partir de laquelle l'avancement est possible.
     */
    public function dateEligibilite(Fonctionnaire $f, int $duree = null): Carbon
    {
        if (!$duree) {
            $ref = $this->getRef($f);
            $duree = $ref?->duree_minimale_ans ?? 2;
        }

        // Base : dernier avancement ou date de titularisation
        // Use loaded relationship to prevent N+1 query inside loop
        $dernierAvancement = $f->avancements
            ->where('statut', 'validé')
            ->sortByDesc('date_effet')
            ->first()
            ?->date_effet;

        $base = $dernierAvancement
            ? Carbon::parse($dernierAvancement)
            : ($f->date_titularisation ? Carbon::parse($f->date_titularisation) : Carbon::today());

        return $base->copy()->addYears($duree);
    }

    /**
     * Retourne la liste des fonctionnaires éligibles aujourd'hui.
     */
    public function tousEligibles(): \Illuminate\Database\Eloquent\Collection
    {
        return Fonctionnaire::with(['poste', 'service', 'avancements'])
            ->where('statut', 'actif')
            ->get()
            ->filter(fn($f) => $this->estEligible($f))
            ->values();
    }

    private array $refCache = [];

    private function getRef(Fonctionnaire $f): ?GradeEchelonRef
    {
        $grade = $f->poste?->grade ?? '';
        $echelon = $f->echelon ?? '';
        $key = "{$grade}_{$echelon}";

        if (!array_key_exists($key, $this->refCache)) {
            $this->refCache[$key] = GradeEchelonRef::where('grade', $grade)
                ->where('echelon', $echelon)
                ->first();
        }

        return $this->refCache[$key];
    }
}
