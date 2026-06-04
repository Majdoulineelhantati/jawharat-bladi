<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Commande;
use App\Models\Produit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CommandeController extends Controller
{
    //     knjibo l orders dyl client li dakhl db
    public function index(Request $request)
    {
        $commandes = Commande::with('lignes.produit')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($commandes);
    }

    // ktjib order whd moadad
    public function show(Request $request, $id)
    {
        $commande = Commande::with('lignes.produit')
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json($commande);
    }

    // bach dir commande jdida د (passer commande)
    public function store(Request $request)
    {
        $request->validate([
            'adresse_livraison' => 'required|string',
            'methode_paiement' => 'required|string',
            'items' => 'required|array|min:1',
            'items.*.produit_id' => 'required|exists:produits,id',
            'items.*.quantite' => 'required|integer|min:1',
        ]);

        return DB::transaction(function () use ($request) {
            $total = 0;
            $lignes = [];

            foreach ($request->items as $item) {
                $produit = Produit::findOrFail($item['produit_id']);

                if ($produit->stock < $item['quantite']) {
                    return response()->json([
                        'message' => "Stock insuffisant pour : {$produit->nom}"
                    ], 422);
                }

                $sousTotal = $produit->prix * $item['quantite'];
                $total += $sousTotal;

                $lignes[] = [
                    'produit_id' => $produit->id,
                    'quantite' => $item['quantite'],
                    'prix_unitaire' => $produit->prix,
                    'personnalisation' => $item['personnalisation'] ?? null,
                ];

                // تخفيض المخزون
                $produit->decrement('stock', $item['quantite']);
            }

            // إنشاء الطلب
            $commande = Commande::create([
                'user_id' => $request->user()->id,
                'date' => now()->toDateString(),
                'statut' => 'en_attente',
                'total' => $total,
                'adresse_livraison' => $request->adresse_livraison,
                'methode_paiement' => $request->methode_paiement,
            ]);

            // إles infos dyl order
            foreach ($lignes as $ligne) {
                $commande->lignes()->create($ligne);
            }

            // hadi la bghet nvider le panier
            $panier = $request->user()->panier;
            if ($panier) {
                $panier->vider();
            }

            return response()->json([
                'commande' => $commande->load('lignes.produit'),
                'message' => 'Commande créée avec succès'
            ], 201);
        });
    }
}
