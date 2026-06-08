<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreNotationRequest extends FormRequest
{
    public function authorize() { return true; }

    public function rules(): array
    {
        return [
            'fonctionnaire_id' => 'required|uuid|exists:fonctionnaires,id',
            'annee'            => 'required|integer|min:2000|max:' . date('Y'),
            'note'             => 'required|numeric|min:0|max:20',
            'appreciation'     => 'nullable|string|max:500',
        ];
    }
}
