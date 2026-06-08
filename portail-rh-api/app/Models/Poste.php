<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Poste extends Model
{
    const UPDATED_AT = null;

    protected $table = 'postes';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = ['id', 'intitule', 'service_id', 'description'];

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function fonctionnaires()
    {
        return $this->hasMany(Fonctionnaire::class);
    }
}
