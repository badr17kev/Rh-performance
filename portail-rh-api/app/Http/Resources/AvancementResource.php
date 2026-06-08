<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class AvancementResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'            => $this->id,
            'echelon_avant' => $this->echelon_avant,
            'echelon_apres' => $this->echelon_apres,
            'date_effet'    => $this->date_effet?->toDateString(),
            'statut'        => $this->statut,
            'propose_par'   => $this->proposePar?->role,
            'valide_par'    => $this->validePar?->role,
            'fonctionnaire' => new FonctionnaireResource($this->whenLoaded('fonctionnaire')),
        ];
    }
}
