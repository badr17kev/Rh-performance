<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class FonctionnaireResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'                      => $this->id,
            'matricule'               => $this->matricule,
            'nom'                     => $this->nom,
            'prenom'                  => $this->prenom,
            'cin'                     => $this->cin,
            'date_naissance'          => $this->date_naissance?->toDateString(),
            'date_recrutement'        => $this->date_recrutement?->toDateString(),
            'date_titularisation'     => $this->date_titularisation?->toDateString(),
            'date_retraite'           => $this->date_retraite->toDateString(),
            'anciennete_ans'          => $this->anciennete,
            'type_emploi'             => $this->type_emploi,
            'cadre'                   => $this->cadre,
            'grade'                   => $this->grade,
            'echelle'                 => $this->echelle,
            'echelon'                 => $this->echelon,
            'indice'                  => $this->indice,
            'poste_responsabilite'    => $this->poste_responsabilite,
            'situation_administrative'=> $this->situation_administrative,
            'est_archive'             => $this->est_archive,
            'service'                 => new ServiceResource($this->whenLoaded('service')),
            'poste'                   => new PosteResource($this->whenLoaded('poste')),
            'statut_badge'            => $this->computeStatutBadge(),
            'role'                    => $this->profile?->role ?? 'fonctionnaire',
            'notations'               => NotationResource::collection($this->whenLoaded('notations')),
            'avancements'             => AvancementResource::collection($this->whenLoaded('avancements')),
            'sanctions'               => SanctionResource::collection($this->whenLoaded('sanctions')),
        ];
    }

    private function computeStatutBadge(): string
    {
        // 1. Sanctions (Highest priority alert)
        if ($this->relationLoaded('sanctions')) {
            // Assuming we check for a sanction that is active/en_vigueur
            if ($this->sanctions->where('statut', 'en_vigueur')->isNotEmpty() || $this->sanctions->where('statut', 'proposé')->isNotEmpty()) {
                return 'SANCTION';
            }
        }

        // 2. Avancements
        if ($this->relationLoaded('avancements')) {
            if ($this->avancements->whereIn('statut', ['proposé', 'en_attente'])->isNotEmpty()) {
                return 'AVANCEMENT';
            }
        }

        // 3. Notations
        if ($this->relationLoaded('notations')) {
            if ($this->notations->whereIn('statut', ['brouillon', 'soumis'])->isNotEmpty()) {
                return 'NOTATION';
            }
        }

        // Default based on situation
        if ($this->situation_administrative === 'Actif') {
            return 'ACTIF';
        }

        return strtoupper($this->situation_administrative) ?? 'INCONNU';
    }
}
