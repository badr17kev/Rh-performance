<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreSanctionRequest;
use App\Http\Resources\SanctionResource;
use App\Models\Fonctionnaire;
use App\Models\Sanction;
use Illuminate\Support\Str;

class SanctionController extends Controller
{
    public function index(Fonctionnaire $fonctionnaire)
    {
        return SanctionResource::collection($fonctionnaire->sanctions()->latest('date_sanction')->get());
    }

    public function store(StoreSanctionRequest $request)
    {
        $sanction = Sanction::create(['id' => Str::uuid(), ...$request->validated()]);
        return new SanctionResource($sanction);
    }

    public function show(Sanction $sanction)
    {
        return new SanctionResource($sanction);
    }
}
