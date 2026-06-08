<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class FonctionnaireCollection extends ResourceCollection
{
    public $collects = FonctionnaireResource::class;
}
