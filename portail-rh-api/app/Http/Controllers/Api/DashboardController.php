<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Fonctionnaire;
use App\Models\Avancement;
use App\Models\Notation;
use App\Services\AvancementEligibiliteService;

class DashboardController extends Controller
{
    public function __construct(private AvancementEligibiliteService $eligibilite) {}

    public function index()
    {
        return response()->json([
            'total_fonctionnaires' => Fonctionnaire::where('statut', 'actif')->count(),
            'par_type'             => Fonctionnaire::where('statut', 'actif')
                                        ->selectRaw('type_emploi, count(*) as total')
                                        ->groupBy('type_emploi')->pluck('total', 'type_emploi'),
            'eligibles_avancement' => $this->eligibilite->tousEligibles()->count(),
            'avancements_en_attente' => Avancement::where('statut', 'proposé')->count(),
            'notations_a_valider'  => Notation::where('statut', 'soumis')->count(),
        ]);
    }

    public function auditLogs()
    {
        $logs = \App\Models\AuditLog::with('user.fonctionnaire')
            ->orderBy('created_at', 'desc')
            ->paginate(30);

        return response()->json($logs);
    }
}
