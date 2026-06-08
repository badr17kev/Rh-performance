<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Support\Str;

class Profile extends Model implements Authenticatable
{
    use \Illuminate\Auth\Authenticatable;

    protected $table = 'profiles';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'fonctionnaire_id', 'role',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }

    public function fonctionnaire()
    {
        return $this->belongsTo(Fonctionnaire::class);
    }

    // Pour la délégation : RH peut agir comme directeur temporairement
    public function hasRole(string ...$roles): bool
    {
        return in_array($this->role, $roles);
    }
}
