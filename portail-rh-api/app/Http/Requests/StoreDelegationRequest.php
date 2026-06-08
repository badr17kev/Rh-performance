<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreDelegationRequest extends FormRequest
{
    public function authorize() { return true; }

    public function rules(): array
    {
        return [
            'delegataire_id' => 'required|uuid|exists:profiles,id',
            'date_debut'     => 'required|date|after_or_equal:today',
            'date_fin'       => 'required|date|after:date_debut',
        ];
    }
}
