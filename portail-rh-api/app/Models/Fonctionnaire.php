<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Fonctionnaire extends Model
{
    protected $table = 'fonctionnaires';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'matricule', 'nom', 'prenom', 'cin', 'genre',
        'date_naissance', 'date_recrutement', 'date_titularisation',
        'service_id', 'poste_id', 'cadre', 'echelon', 'indice',
        'type_emploi',   // MI | IM
        'poste_responsabilite',
        'position_admin',
        'statut',
    ];

    protected $casts = [
        'date_naissance'      => 'date',
        'date_recrutement'    => 'date',
        'date_titularisation' => 'date',
    ];

    // ── Relations ───────────────────────────────────────────
    public function service()    { return $this->belongsTo(Service::class); }
    public function poste()      { return $this->belongsTo(Poste::class); }
    public function profile()    { return $this->hasOne(Profile::class); }
    public function notations()  { return $this->hasMany(Notation::class); }
    public function avancements(){ return $this->hasMany(Avancement::class); }
    public function sanctions()  { return $this->hasMany(Sanction::class); }

    // ── Accesseurs métier ────────────────────────────────────
    public function getDateRetraiteAttribute(): \Carbon\Carbon
    {
        return $this->date_naissance->copy()->addYears(60);
    }

    public function getAncienneteAttribute(): int
    {
        return $this->date_recrutement->diffInYears(now());
    }

    public function getEstArchiveAttribute(): bool
    {
        return $this->statut === 'archive';
    }

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
