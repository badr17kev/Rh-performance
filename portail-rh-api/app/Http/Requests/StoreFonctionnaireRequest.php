<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreFonctionnaireRequest extends FormRequest
{
    public function authorize() { return true; }

    public function rules(): array
    {
        return [
            'matricule'               => 'required|string|regex:/^1961\d{3}$/|unique:fonctionnaires',
            'nom'                     => 'required|string|max:100',
            'prenom'                  => 'required|string|max:100',
            'cin'                     => 'required|string|max:20|unique:fonctionnaires',
            'date_naissance'          => 'required|date|before:-18 years',
            'date_recrutement'        => 'required|date|after:date_naissance',
            'date_titularisation'     => 'nullable|date|after_or_equal:date_recrutement',
            'service_id'              => 'required|uuid|exists:services,id',
            'poste_id'                => 'required|uuid|exists:postes,id',
            'echelon'                 => 'required|integer|min:1',
            'type_emploi'             => 'required|in:MI,IM',
            'poste_responsabilite'    => 'nullable|in:chef de bureau,chef de service,chef de division,secrétaire général',
            'situation_administrative'=> 'required|string|max:100',
        ];
    }
}
