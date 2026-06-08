<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class AuditLog extends Model
{
    protected $table = 'audit_log';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;
    protected $fillable = [
        'id', 'user_id', 'action', 'entity_type', 'entity_id', 'old_values', 'new_values', 'created_at',
    ];

    public function user()
    {
        return $this->belongsTo(Profile::class, 'user_id');
    }

    protected static function boot()
    {
        parent::boot();
        static::creating(fn($m) => $m->id ??= Str::uuid());
    }
}
