<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Commande extends Model
{
    protected $fillable = [
        'user_id', 'date', 'statut', 'total',
        'adresse_livraison', 'methode_paiement', 'reference'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function lignes()
    {
        return $this->hasMany(LigneCommande::class);
    }

    protected static function booted()
    {
        static::creating(function ($commande) {
            $commande->reference = 'CMD-' . date('Y') . '-' . strtoupper(uniqid());
        });
    }
}
