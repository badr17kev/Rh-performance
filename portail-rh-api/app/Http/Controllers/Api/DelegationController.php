<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreDelegationRequest;
use App\Services\DelegationService;
use Carbon\Carbon;

class DelegationController extends Controller
{
    public function __construct(private DelegationService $service) {}

    public function store(StoreDelegationRequest $request)
    {
        $profile = $request->get('_auth_profile');

        $delegation = $this->service->deleguer(
            $profile->id,
            $request->delegataire_id,
            Carbon::parse($request->date_debut),
            Carbon::parse($request->date_fin),
        );

        return response()->json($delegation, 201);
    }

    public function revoquer()
    {
        $profile = request()->get('_auth_profile');
        $this->service->revoquer($profile->id);
        return response()->json(['message' => 'Délégation révoquée.']);
    }
}
