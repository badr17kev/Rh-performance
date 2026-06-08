<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class CommuneInfo extends Model
{
    protected $table = 'commune_infos';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = [
        'id', 'type', 'titre', 'contenu', 'image_url', 'publie', 'ordre', 'created_by',
    ];

    protected $casts = [
        'publie' => 'boolean',
        'ordre'  => 'integer',
    ];

    public function createdBy()
    {
        return $this->belongsTo(Profile::class, 'created_by');
    }

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
