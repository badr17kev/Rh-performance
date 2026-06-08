<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Fonctionnaire;
use App\Services\FonctionnairesExport;
use App\Services\PdfExportService;
use Maatwebsite\Excel\Facades\Excel;

class ExportController extends Controller
{
    public function __construct(private PdfExportService $pdf) {}

    public function excelFonctionnaires()
    {
        return Excel::download(new FonctionnairesExport, 'fonctionnaires_' . now()->format('Ymd') . '.xlsx');
    }

    public function pdfFiche(Fonctionnaire $fonctionnaire)
    {
        return $this->pdf->fiche($fonctionnaire);
    }

    public function pdfListe()
    {
        return $this->pdf->liste();
    }
}
