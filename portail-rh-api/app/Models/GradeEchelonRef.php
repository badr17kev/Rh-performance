<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class GradeEchelonRef extends Model
{
    protected $table = 'grade_echelon_ref';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = ['id', 'cadre', 'grade', 'echelle', 'echelon', 'duree_minimale_ans', 'indice'];

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
