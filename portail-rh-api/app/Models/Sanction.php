<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Sanction extends Model
{
    const UPDATED_AT = null;

    protected $table = 'sanctions';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'fonctionnaire_id', 'type', 'date_sanction',
        'duree_jours', 'description', 'statut', 'motif_rejet', 'saisi_par',
    ];

    protected $casts = [
        'date_sanction' => 'date',
        'duree_jours'   => 'integer',
    ];

    public function fonctionnaire() { return $this->belongsTo(Fonctionnaire::class); }
    public function saisiPar()     { return $this->belongsTo(Profile::class, 'saisi_par'); }

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
