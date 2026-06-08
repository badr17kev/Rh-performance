<?php
$fId = \Illuminate\Support\Str::uuid();
\DB::table('fonctionnaires')->insert([
  'id' => $fId,
  'matricule' => 'ADM-001',
  'nom' => 'Admin',
  'prenom' => 'System',
  'cin' => 'AB123456',
  'genre' => 'M',
  'date_naissance' => '1980-01-01',
  'date_recrutement' => '2000-01-01',
  'type_emploi' => 'MI',
  'commune_origine' => 'Rabat',
  'categorie' => 'A',
  'specialite' => 'Informatique',
  'corps' => 'Ingenieur',
  'cadre' => 'Principal',
  'grade' => '1',
  'echelle' => '11',
  'statut' => 'actif',
  'created_at' => now(),
  'updated_at' => now()
]);

$p = App\Models\Profile::find('a5eb95e5-a04a-4409-9bae-3b36210ee447');
$p->fonctionnaire_id = $fId;
$p->save();

echo "Fonctionnaire linked!";
