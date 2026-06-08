<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreSanctionRequest extends FormRequest
{
    public function authorize() { return true; }

    public function rules(): array
    {
        return [
            'fonctionnaire_id'    => 'required|uuid|exists:fonctionnaires,id',
            'type_sanction'       => 'required|string|max:100',
            'date_sanction'       => 'required|date',
            'motif'               => 'required|string|max:1000',
            'reference_decision'  => 'nullable|string|max:200',
        ];
    }
}
