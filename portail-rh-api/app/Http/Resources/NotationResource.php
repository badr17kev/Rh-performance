<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class NotationResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'          => $this->id,
            'annee'       => $this->annee,
            'note'        => $this->note,
            'appreciation'=> $this->appreciation,
            'statut'      => $this->statut,
            'fonctionnaire' => new FonctionnaireResource($this->whenLoaded('fonctionnaire')),
        ];
    }
}
