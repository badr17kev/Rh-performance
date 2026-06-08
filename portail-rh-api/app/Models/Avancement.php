<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Avancement extends Model
{
    const UPDATED_AT = null;

    protected $table = 'avancements';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'fonctionnaire_id', 'type_avancement', 'nouveau_grade', 'nouvelle_echelle', 'echelon_actuel', 'nouvel_echelon', 'nouvelle_classe', 'date_effet', 'motif', 'note_obtenue', 'numero_decision', 'created_by', 'statut', 'motif_rejet', 'propose_par', 'valide_par', 'old_echelon_ref_id', 'new_echelon_ref_id',
    ];

    // statut ENUM : proposé | validé | rejeté | annulé
    protected $casts = ['date_effet' => 'date'];

    public function fonctionnaire() { return $this->belongsTo(Fonctionnaire::class); }
    public function proposePar()    { return $this->belongsTo(Profile::class, 'propose_par'); }
    public function validePar()     { return $this->belongsTo(Profile::class, 'valide_par'); }
    public function createdBy()     { return $this->belongsTo(Profile::class, 'created_by'); }
    public function oldEchelonRef() { return $this->belongsTo(GradeEchelonRef::class, 'old_echelon_ref_id'); }
    public function newEchelonRef() { return $this->belongsTo(GradeEchelonRef::class, 'new_echelon_ref_id'); }

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
