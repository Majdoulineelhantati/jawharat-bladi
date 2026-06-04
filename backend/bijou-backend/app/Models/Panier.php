<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Panier extends Model
{
    protected $fillable = ['user_id', 'date_creation'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(PanierItem::class);
    }

    public function calculerTotal()
    {
        return $this->items->sum(fn($item) => $item->produit->prix * $item->quantite);
    }

    public function vider()
    {
        $this->items()->delete();
    }
}