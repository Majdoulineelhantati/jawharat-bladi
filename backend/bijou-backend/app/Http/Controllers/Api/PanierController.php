<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Panier;
use App\Models\Produit;
use Illuminate\Http\Request;

class PanierController extends Controller
{
    // hadi bach njib l panier li kayna db
    private function getPanier(Request $request)
    {
        return Panier::firstOrCreate(
            ['user_id' => $request->user()->id],
            ['date_creation' => now()->toDateString()]
        );
    }

    // جلب محتويات السلة
    public function index(Request $request)
    {
        $panier = $this->getPanier($request);
        $panier->load('items.produit');

        return response()->json([
            'items' => $panier->items,
            'total' => $panier->calculerTotal(),
        ]);
    }

    // hadi la bghet n ajouter au panier
    public function addItem(Request $request)
    {
        $request->validate([
            'produit_id' => 'required|exists:produits,id',
            'quantite' => 'integer|min:1',
            'personnalisation' => 'nullable|array',
        ]);

        $panier = $this->getPanier($request);
        $produit = Produit::findOrFail($request->produit_id);

        if ($produit->stock < ($request->quantite ?? 1)) {
            return response()->json(['message' => 'Stock insuffisant.'], 422);
        }

        $item = $panier->items()->updateOrCreate(
            ['produit_id' => $request->produit_id],
            [
                'quantite' => $request->quantite ?? 1,
                'personnalisation' => $request->personnalisation,
            ]
        );

        return response()->json($item->load('produit'), 201);
    }

    // حla bghet ndir spprimer l panier
    public function removeItem(Request $request, $id)
    {
        $panier = $this->getPanier($request);
        $panier->items()->where('id', $id)->delete();
        return response()->json(['message' => 'Article retiré du panier']);
    }

    // la bghet ndir vider l panier
    public function vider(Request $request)
    {
        $panier = $this->getPanier($request);
        $panier->vider();
        return response()->json(['message' => 'Panier vidé avec succès']);
    }
}
