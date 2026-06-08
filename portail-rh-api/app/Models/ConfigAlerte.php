<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ConfigAlerte extends Model
{
    const CREATED_AT = null;

    protected $table = 'config_alertes';
    protected $primaryKey = 'cle';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = ['cle', 'valeur', 'description', 'modifie_par'];
}
