<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CommuneInfo;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CommuneInfoController extends Controller
{
    public function index()
    {
        return response()->json(CommuneInfo::all()->pluck('valeur', 'cle'));
    }

    public function store(Request $request)
    {
        $request->validate(['cle' => 'required|string', 'valeur' => 'required|string']);
        $info = CommuneInfo::create(['id' => Str::uuid(), ...$request->only('cle', 'valeur')]);
        return response()->json($info, 201);
    }

    public function update(Request $request, CommuneInfo $commune)
    {
        $commune->update($request->only('valeur'));
        return response()->json($commune);
    }

    public function destroy(CommuneInfo $commune)
    {
        $commune->delete();
        return response()->json(null, 204);
    }
}
