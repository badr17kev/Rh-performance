<?php

namespace App\Services;

use App\Models\Fonctionnaire;
use Barryvdh\DomPDF\Facade\Pdf;

class PdfExportService
{
    public function fiche(Fonctionnaire $f): \Illuminate\Http\Response
    {
        $f->load(['service', 'poste', 'notations', 'avancements', 'sanctions']);

        $pdf = Pdf::loadView('pdf.fiche_fonctionnaire', ['f' => $f])
            ->setPaper('A4', 'portrait');

        return $pdf->download("fiche_{$f->matricule}.pdf");
    }

    public function liste(): \Illuminate\Http\Response
    {
        $fonctionnaires = Fonctionnaire::with(['service', 'poste'])
            ->where('est_archive', false)
            ->get();

        $pdf = Pdf::loadView('pdf.liste_fonctionnaires', compact('fonctionnaires'))
            ->setPaper('A4', 'landscape');

        return $pdf->download('liste_fonctionnaires_' . now()->format('Ymd') . '.pdf');
    }
}
