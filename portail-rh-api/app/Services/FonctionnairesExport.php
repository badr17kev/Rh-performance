<?php

namespace App\Services;

use App\Models\Fonctionnaire;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class FonctionnairesExport implements FromCollection, WithHeadings, WithMapping, WithStyles
{
    public function collection()
    {
        return Fonctionnaire::with(['service', 'poste'])
            ->where('est_archive', false)
            ->get();
    }

    public function headings(): array
    {
        return [
            'Matricule', 'Nom', 'Prénom', 'CIN',
            'Date Naissance', 'Date Recrutement', 'Date Titularisation',
            'Date Retraite', 'Ancienneté (ans)',
            'Service', 'Poste', 'Grade', 'Échelle', 'Échelon',
            'Type Emploi', 'Poste Responsabilité', 'Situation Administrative',
        ];
    }

    public function map($f): array
    {
        return [
            $f->matricule,
            $f->nom,
            $f->prenom,
            $f->cin,
            $f->date_naissance?->format('d/m/Y'),
            $f->date_recrutement?->format('d/m/Y'),
            $f->date_titularisation?->format('d/m/Y'),
            $f->date_retraite->format('d/m/Y'),
            $f->anciennete,
            $f->service?->nom,
            $f->poste?->intitule,
            $f->poste?->grade,
            $f->poste?->echelle,
            $f->echelon,
            $f->type_emploi,
            $f->poste_responsabilite ?? '—',
            $f->situation_administrative,
        ];
    }

    public function styles(Worksheet $sheet): array
    {
        return [
            1 => ['font' => ['bold' => true]],
        ];
    }
}
