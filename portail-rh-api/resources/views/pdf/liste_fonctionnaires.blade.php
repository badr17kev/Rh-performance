<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { font-family: DejaVu Sans, sans-serif; font-size: 9px; }
  h1 { font-size: 14px; text-align: center; margin-bottom: 5px; }
  .subtitle { text-align: center; font-size: 10px; color: #666; margin-bottom: 15px; }
  table { width: 100%; border-collapse: collapse; }
  th { background: #1a3c5e; color: white; padding: 6px 4px; text-align: left; font-size: 9px; }
  td { padding: 4px; border: 1px solid #ddd; }
  tr:nth-child(even) { background: #f9f9f9; }
</style>
</head>
<body>
  <h1>Commune de Larache — Liste des Fonctionnaires</h1>
  <p class="subtitle">Généré le {{ now()->format('d/m/Y à H:i') }} — Total : {{ $fonctionnaires->count() }}</p>

  <table>
    <thead>
      <tr>
        <th>Matricule</th>
        <th>Nom</th>
        <th>Prénom</th>
        <th>CIN</th>
        <th>Service</th>
        <th>Poste</th>
        <th>Grade</th>
        <th>Éch.</th>
        <th>Échelon</th>
        <th>Type</th>
        <th>Recrutement</th>
        <th>Retraite</th>
      </tr>
    </thead>
    <tbody>
      @foreach($fonctionnaires as $f)
      <tr>
        <td>{{ $f->matricule }}</td>
        <td>{{ $f->nom }}</td>
        <td>{{ $f->prenom }}</td>
        <td>{{ $f->cin }}</td>
        <td>{{ $f->service?->nom }}</td>
        <td>{{ $f->poste?->intitule }}</td>
        <td>{{ $f->poste?->grade }}</td>
        <td>{{ $f->poste?->echelle }}</td>
        <td>{{ $f->echelon }}</td>
        <td>{{ $f->type_emploi }}</td>
        <td>{{ $f->date_recrutement?->format('d/m/Y') }}</td>
        <td>{{ $f->date_retraite->format('d/m/Y') }}</td>
      </tr>
      @endforeach
    </tbody>
  </table>
</body>
</html>
