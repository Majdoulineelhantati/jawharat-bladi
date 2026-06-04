<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Produit;
use App\Models\Categorie;
use Illuminate\Http\Request;

class ProduitController extends Controller
{
    // جلب قائمة المنتجات (مع فلترة وتصفح)
    public function index(Request $request)
    {
        $query = Produit::with('categorie')->where('actif', true);

        // فلترة حسب التصنيف
        if ($request->categorie) {
            $query->whereHas('categorie', fn($q) => $q->where('slug', $request->categorie));
        }

        // ila bghet n9aleb b smiya
        if ($request->search) {
            $query->where('nom', 'like', '%' . $request->search . '%');
        }

        $produits = $query->orderBy('created_at', 'desc')->paginate(12);

        return response()->json($produits);
    }

    // جلب منتج واحد حسب slug
    public function show($slug)
    {
        $produit = Produit::with('categorie')
            ->where('slug', $slug)
            ->where('actif', true)
            ->firstOrFail();

        return response()->json($produit);
    }

    //  جمktjib les produits par categories
    public function categories()
    {
        $categories = Categorie::withCount('produits')->get();
        return response()->json($categories);
    }
}
