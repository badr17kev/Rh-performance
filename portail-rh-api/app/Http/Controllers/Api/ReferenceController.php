<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\Poste;
use Illuminate\Http\Request;

class ReferenceController extends Controller
{
    public function services()
    {
        return response()->json(Service::orderBy('nom')->get());
    }

    public function postes()
    {
        return response()->json(Poste::orderBy('intitule')->get());
    }
}
