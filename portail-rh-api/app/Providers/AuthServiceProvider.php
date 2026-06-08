<?php

namespace App\Providers;

use App\Models\Fonctionnaire;
use App\Models\Avancement;
use App\Models\Notation;
use App\Policies\FonctionnairePolicy;
use App\Policies\AvancementPolicy;
use App\Policies\NotationPolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * The model to policy mappings for the application.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        Fonctionnaire::class => FonctionnairePolicy::class,
        Avancement::class    => AvancementPolicy::class,
        Notation::class      => NotationPolicy::class,
    ];

    /**
     * Register any authentication / authorization services.
     */
    public function boot(): void
    {
        $this->registerPolicies();
    }
}
