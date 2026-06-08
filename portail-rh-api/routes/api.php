<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FonctionnaireController;
use App\Http\Controllers\Api\AvancementController;
use App\Http\Controllers\Api\NotationController;
use App\Http\Controllers\Api\SanctionController;
use App\Http\Controllers\Api\DelegationController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\CommuneInfoController;
use App\Http\Controllers\Api\ExportController;

// ── Public ───────────────────────────────────────────────────

use App\Http\Controllers\Api\ReferenceController;

// ── Authentifié ──────────────────────────────────────────────
Route::middleware('supabase.auth')->group(function () {

    Route::get('commune', [CommuneInfoController::class, 'index']);
    Route::get('statistiques/overview', [\App\Http\Controllers\Api\StatistiquesController::class, 'overview']);

    // Référentiels (Services, Postes)
    Route::get('services', [ReferenceController::class, 'services']);
    Route::get('postes', [ReferenceController::class, 'postes']);

    // Statistiques (Detailed)
    Route::get('statistiques/demographie', [\App\Http\Controllers\Api\StatistiquesController::class, 'demographie']);

    // Fonctionnaire : son propre dossier
    Route::middleware('role:fonctionnaire,rh,directeur')->group(function () {
        Route::get('moi', [FonctionnaireController::class, 'moi']);
    });

    // RH + Directeur
    Route::middleware('role:rh,directeur')->group(function () {
        Route::get('dashboard', [DashboardController::class, 'index']);
        Route::apiResource('fonctionnaires', FonctionnaireController::class);
        Route::post('fonctionnaires/{fonctionnaire}/archiver', [FonctionnaireController::class, 'archiver']);

        Route::apiResource('fonctionnaires.notations', NotationController::class)->shallow();
        Route::get('notations', [NotationController::class, 'globalIndex']);
        Route::get('notations/stats', [NotationController::class, 'stats']);
        Route::post('notations/{notation}/soumettre', [NotationController::class, 'soumettre']);
        
        Route::apiResource('fonctionnaires.sanctions', SanctionController::class)->shallow();

        Route::get('avancements/eligibles', [AvancementController::class, 'eligibles']);
        Route::get('avancements', [AvancementController::class, 'globalIndex']);
        Route::get('avancements/stats', [AvancementController::class, 'stats']);
        
        Route::apiResource('fonctionnaires.avancements', AvancementController::class)
            ->shallow()
            ->only(['index', 'store', 'show']);

        Route::get('export/excel', [ExportController::class, 'excelFonctionnaires']);
        Route::get('export/pdf/liste', [ExportController::class, 'pdfListe']);
        Route::get('export/pdf/{fonctionnaire}', [ExportController::class, 'pdfFiche']);
    });

    // Directeur uniquement
    Route::middleware('role:directeur')->group(function () {
        Route::post('avancements/{avancement}/valider', [AvancementController::class, 'valider']);
        Route::post('avancements/{avancement}/rejeter', [AvancementController::class, 'rejeter']);

        Route::post('notations/{notation}/valider', [NotationController::class, 'valider']);
        Route::post('notations/{notation}/rejeter', [NotationController::class, 'rejeter']);

        Route::post('delegations', [DelegationController::class, 'store']);
        Route::delete('delegations/active', [DelegationController::class, 'revoquer']);

        Route::get('audit-logs', [DashboardController::class, 'auditLogs']);
        Route::apiResource('commune', CommuneInfoController::class)
            ->only(['store', 'update', 'destroy']);
    });
});
