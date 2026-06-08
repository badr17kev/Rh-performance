<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAvancementRequest extends FormRequest
{
    public function authorize() { return true; }

    public function rules(): array
    {
        return [
            'fonctionnaire_id' => 'required|uuid|exists:fonctionnaires,id',
            'echelon_avant'    => 'required|integer|min:1',
            'echelon_apres'    => 'required|integer|gt:echelon_avant',
            'date_effet'       => 'required|date|after_or_equal:today',
        ];
    }
}
