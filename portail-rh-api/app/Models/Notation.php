<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Notation extends Model
{
    const UPDATED_AT = null;

    protected $table = 'notations';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'fonctionnaire_id', 'annee', 'note', 'appreciation',
        'appreciation_gen', 'notateur_id', 'date_notation', 'statut',
        'motif_rejet', 'is_latest', 'saisi_par', 'valide_par',
    ];

    // statut ENUM : brouillon | soumis | validé | rejeté
    protected $casts = [
        'note' => 'float',
        'date_notation' => 'date',
        'is_latest'     => 'boolean',
    ];

    public function fonctionnaire() { return $this->belongsTo(Fonctionnaire::class); }
    public function saisiPar()     { return $this->belongsTo(Profile::class, 'saisi_par'); }
    public function validePar()    { return $this->belongsTo(Profile::class, 'valide_par'); }
    public function notateur()     { return $this->belongsTo(Profile::class, 'notateur_id'); }

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
