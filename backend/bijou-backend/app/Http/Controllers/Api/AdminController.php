<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Commande;
use App\Models\Produit;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    // statistique dyl dashboard  total_ventes": 5000,  "nb_commandes": 20, "nb_clients": 15,  "nb_produits": 8

    public function stats()
    {
        return response()->json([
            'total_ventes' => Commande::where('statut', '!=', 'annulee')->sum('total'),
            'nb_commandes' => Commande::count(),
            'nb_clients' => User::where('role', 'client')->count(),
            'nb_produits' => Produit::where('actif', true)->count(),
            'commandes_recentes' => Commande::with('user')->latest()->take(5)->get(),
            'stock_faible' => Produit::where('stock', '<', 3)->where('actif', true)->get(),
        ]);
    }

    // ktjib lina les infos dyl commandes ou client
    public function commandes(Request $request)
    {
        $query = Commande::with(['user', 'lignes.produit']);

        // فلترة حسب الحالة
        if ($request->statut) {
            $query->where('statut', $request->statut);
        }

        return response()->json($query->latest()->paginate(20));
    }

    // kat7adad lina statut dyl commande
    public function updateStatut(Request $request, $id)
    {
        $request->validate([
            'statut' => 'required|in:en_attente,en_cours,confirmee,en_preparation,expediee,livree,annulee'
        ]);

        $commande = Commande::findOrFail($id);
        $commande->update(['statut' => $request->statut]);

        return response()->json($commande);
    }

    //ktjib lia les clients  
    public function clients()
    {
        $clients = User::where('role', 'client')
            ->withCount('commandes')
            ->latest()
            ->paginate(20);

        return response()->json($clients);
    }
}
