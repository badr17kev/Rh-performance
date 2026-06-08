<?php

namespace App\Policies;

use App\Models\Notation;
use App\Models\Profile;

class NotationPolicy
{
    public function create(Profile $profile): bool
    {
        return in_array($profile->role, ['rh', 'directeur']);
    }

    public function valider(Profile $profile, Notation $notation): bool
    {
        return $profile->role === 'directeur'
            && $notation->statut === 'soumis';
    }

    public function rejeter(Profile $profile, Notation $notation): bool
    {
        return $this->valider($profile, $notation);
    }
}
