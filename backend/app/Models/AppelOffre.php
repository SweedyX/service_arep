<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AppelOffre extends Model
{
    protected $table = 'appels_offres';

    protected $fillable = [
        'reference',
        'titre',
        'date_publication',
        'estimation',
    ];

    protected function casts(): array
    {
        return [
            'date_publication' => 'date',
            'estimation' => 'decimal:2',
        ];
    }

    public function societes(): HasMany
    {
        return $this->hasMany(Societe::class, 'appel_offre_id');
    }
}
