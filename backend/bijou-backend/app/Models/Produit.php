<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    protected $fillable = [
        'categorie_id', 'nom', 'slug', 'description', 'prix', 'stock',
        'image', 'video', 'materiaux', 'personnalisable', 'badge', 'actif'
    ];

    protected $casts = [
        'materiaux' => 'array',
        'personnalisable' => 'boolean',
        'actif' => 'boolean',
        'prix' => 'decimal:2',
    ];

    public function categorie()
    {
        return $this->belongsTo(Categorie::class);
    }

    public function panierItems()
    {
        return $this->hasMany(PanierItem::class);
    }

    public function ligneCommandes()
    {
        return $this->hasMany(LigneCommande::class);
    }
}
