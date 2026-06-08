<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class PosteResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'       => $this->id,
            'intitule' => $this->intitule,
            'cadre'    => $this->cadre,
            'grade'    => $this->grade,
            'echelle'  => $this->echelle,
        ];
    }
}
