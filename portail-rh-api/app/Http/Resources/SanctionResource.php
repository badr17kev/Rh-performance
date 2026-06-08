<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class SanctionResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'                 => $this->id,
            'type_sanction'      => $this->type_sanction,
            'date_sanction'      => $this->date_sanction?->toDateString(),
            'motif'              => $this->motif,
            'reference_decision' => $this->reference_decision,
        ];
    }
}
