<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Service extends Model
{
    const UPDATED_AT = null;

    protected $table = 'services';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = ['id', 'nom', 'description'];

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }

    public function fonctionnaires()
    {
        return $this->hasMany(Fonctionnaire::class);
    }
}
