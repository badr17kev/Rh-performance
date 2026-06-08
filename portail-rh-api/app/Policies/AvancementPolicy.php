<?php

namespace App\Policies;

use App\Models\Avancement;
use App\Models\Profile;

class AvancementPolicy
{
    public function propose(Profile $profile): bool
    {
        return in_array($profile->role, ['rh', 'directeur']);
    }

    public function valider(Profile $profile, Avancement $avancement): bool
    {
        return $profile->role === 'directeur'
            && $avancement->statut === 'proposé';
    }

    public function rejeter(Profile $profile, Avancement $avancement): bool
    {
        return $this->valider($profile, $avancement);
    }
}
