<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateFonctionnaireRequest extends FormRequest
{
    public function authorize() { return true; }

    public function rules(): array
    {
        $id = $this->route('fonctionnaire');
        return [
            'matricule'               => "sometimes|string|regex:/^1961\d{3}$/|unique:fonctionnaires,matricule,{$id}",
            'nom'                     => 'sometimes|string|max:100',
            'prenom'                  => 'sometimes|string|max:100',
            'cin'                     => "sometimes|string|max:20|unique:fonctionnaires,cin,{$id}",
            'date_naissance'          => 'sometimes|date|before:-18 years',
            'date_recrutement'        => 'sometimes|date',
            'date_titularisation'     => 'nullable|date',
            'service_id'              => 'sometimes|uuid|exists:services,id',
            'poste_id'                => 'sometimes|uuid|exists:postes,id',
            'echelon'                 => 'sometimes|integer|min:1',
            'type_emploi'             => 'sometimes|in:MI,IM',
            'poste_responsabilite'    => 'nullable|in:chef de bureau,chef de service,chef de division,secrétaire général',
            'situation_administrative'=> 'sometimes|string|max:100',
        ];
    }
}
