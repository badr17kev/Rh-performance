<?php

namespace App\Policies;

use App\Models\Fonctionnaire;
use App\Models\Profile;

class FonctionnairePolicy
{
    public function viewAny(Profile $profile): bool
    {
        return in_array($profile->role, ['rh', 'directeur']);
    }

    public function view(Profile $profile, Fonctionnaire $fonctionnaire): bool
    {
        // Fonctionnaire voit uniquement son propre dossier
        if ($profile->role === 'fonctionnaire') {
            return $profile->fonctionnaire_id === $fonctionnaire->id;
        }
        return in_array($profile->role, ['rh', 'directeur']);
    }

    public function create(Profile $profile): bool
    {
        return in_array($profile->role, ['rh', 'directeur']);
    }

    public function update(Profile $profile, Fonctionnaire $fonctionnaire): bool
    {
        if ($fonctionnaire->est_archive) return false;
        return in_array($profile->role, ['rh', 'directeur']);
    }

    public function delete(Profile $profile, Fonctionnaire $fonctionnaire): bool
    {
        return $profile->role === 'directeur';
    }

    public function archiver(Profile $profile, Fonctionnaire $fonctionnaire): bool
    {
        return in_array($profile->role, ['rh', 'directeur'])
            && !$fonctionnaire->est_archive;
    }
}
