<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Societe extends Model
{
    protected $hidden = [
        'raison_sociale',
        'email',
        'telephone',
    ];

    protected $fillable = [
        'appel_offre_id',
        'nom',
        'montant_offre',
    ];

    protected function casts(): array
    {
        return [
            'montant_offre' => 'decimal:2',
        ];
    }

    public function appelOffre(): BelongsTo
    {
        return $this->belongsTo(AppelOffre::class, 'appel_offre_id');
    }
}
