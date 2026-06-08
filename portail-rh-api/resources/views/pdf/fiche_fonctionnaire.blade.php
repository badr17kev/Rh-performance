<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { font-family: DejaVu Sans, sans-serif; font-size: 11px; }
  h1 { font-size: 14px; text-align: center; }
  .label { font-weight: bold; width: 180px; }
  table { width: 100%; border-collapse: collapse; margin-top: 10px; }
  td { padding: 5px 8px; border: 1px solid #ccc; }
  .header { background: #1a3c5e; color: white; }
</style>
</head>
<body>
  <h1>Commune de Larache — Fiche Fonctionnaire</h1>
  <table>
    <tr><td class="label">Matricule</td><td>{{ $f->matricule }}</td>
        <td class="label">CIN</td><td>{{ $f->cin }}</td></tr>
    <tr><td class="label">Nom complet</td><td colspan="3">{{ $f->nom }} {{ $f->prenom }}</td></tr>
    <tr><td class="label">Date naissance</td><td>{{ $f->date_naissance?->format('d/m/Y') }}</td>
        <td class="label">Date retraite</td><td>{{ $f->date_retraite->format('d/m/Y') }}</td></tr>
    <tr><td class="label">Date recrutement</td><td>{{ $f->date_recrutement?->format('d/m/Y') }}</td>
        <td class="label">Ancienneté</td><td>{{ $f->anciennete }} ans</td></tr>
    <tr><td class="label">Service</td><td>{{ $f->service?->nom }}</td>
        <td class="label">Poste</td><td>{{ $f->poste?->intitule }}</td></tr>
    <tr><td class="label">Grade</td><td>{{ $f->poste?->grade }}</td>
        <td class="label">Échelle / Échelon</td><td>{{ $f->poste?->echelle }} / {{ $f->echelon }}</td></tr>
    <tr><td class="label">Type emploi</td><td>{{ $f->type_emploi }}</td>
        <td class="label">Poste responsabilité</td><td>{{ $f->poste_responsabilite ?? '—' }}</td></tr>
    <tr><td class="label">Situation administrative</td><td colspan="3">{{ $f->situation_administrative }}</td></tr>
  </table>

  <h2 style="margin-top:20px;font-size:12px;">Historique avancements</h2>
  <table>
    <tr class="header"><td>Date effet</td><td>Échelon avant</td><td>Échelon après</td><td>Statut</td></tr>
    @forelse($f->avancements as $a)
    <tr><td>{{ $a->date_effet?->format('d/m/Y') }}</td>
        <td>{{ $a->echelon_avant }}</td><td>{{ $a->echelon_apres }}</td>
        <td>{{ $a->statut }}</td></tr>
    @empty
    <tr><td colspan="4">Aucun avancement</td></tr>
    @endforelse
  </table>
</body>
</html>
