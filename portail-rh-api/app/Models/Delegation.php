<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Delegation extends Model
{
    const UPDATED_AT = null;

    protected $table = 'delegations';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'directeur_id', 'delegue_id',
        'date_debut', 'date_fin', 'motif', 'actif',
    ];

    protected $casts = [
        'date_debut' => 'date',
        'date_fin'   => 'date',
        'actif'      => 'boolean',
    ];

    public function directeur()   { return $this->belongsTo(Profile::class, 'directeur_id'); }
    public function delegue()     { return $this->belongsTo(Profile::class, 'delegue_id'); }

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
