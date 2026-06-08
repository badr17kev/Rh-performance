<?php

namespace App\Console\Commands;

use App\Services\DelegationService;
use Illuminate\Console\Command;

class ExpirerDelegations extends Command
{
    protected $signature   = 'delegations:expirer';
    protected $description = 'Désactive les délégations dont la date_fin est dépassée';

    public function handle(DelegationService $service): void
    {
        $n = $service->expireAnciennes();
        $this->info("{$n} délégation(s) expirée(s).");
    }
}
