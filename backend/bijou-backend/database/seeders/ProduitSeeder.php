<?php

namespace Database\Seeders;

use App\Models\Produit;
use App\Models\Categorie;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProduitSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Categorie::all();

        $produits = [
            [
                'nom' => 'Bague Sertie Rubis',
                'description' => 'Bague traditionnelle sertie de rubis naturels. Or 18K.',
                'prix' => 4500,
                'stock' => 10,
                'personnalisable' => true,
                'badge' => 'Bestseller',
                'materiaux' => ['Or 18K', 'Rubis', 'Argent'],
            ],
            [
                'nom' => 'Collier Douh Ambre',
                'description' => 'Collier traditionnel en ambre naturelle. Pièce unique.',
                'prix' => 3200,
                'stock' => 5,
                'personnalisable' => false,
                'badge' => 'Nouveau',
                'materiaux' => ['Ambre', 'Argent', 'Fil soie'],
            ],
            [
                'nom' => 'Bracelet Or Brillé',
                'description' => 'Bracelet en or brillé avec gravures traditionnelles.',
                'prix' => 2800,
                'stock' => 15,
                'personnalisable' => true,
                'badge' => 'Promotion',
                'materiaux' => ['Or 18K', 'Émail'],
            ],
            [
                'nom' => 'Amulette Khamsa',
                'description' => 'Amulette Khamsa pour protection. Argent massif.',
                'prix' => 890,
                'stock' => 20,
                'personnalisable' => true,
                'badge' => null,
                'materiaux' => ['Argent', 'Pierres fines'],
            ],
            [
                'nom' => 'Creole Sertie Zircon',
                'description' => 'Creoles en or serties de zircons blancs.',
                'prix' => 1950,
                'stock' => 8,
                'personnalisable' => false,
                'badge' => null,
                'materiaux' => ['Or 14K', 'Zircon'],
            ],
            [
                'nom' => 'Rassoul Traditionnel',
                'description' => 'Rassoul en argent avec motifs traditionnels.',
                'prix' => 1500,
                'stock' => 12,
                'personnalisable' => true,
                'badge' => 'Bestseller',
                'materiaux' => ['Argent', 'Cuir'],
            ],
        ];

        foreach ($produits as $index => $produit) {
            $categorie = $categories[$index % count($categories)];
            
            Produit::create([
                'nom' => $produit['nom'],
                'slug' => Str::slug($produit['nom']) . '-' . uniqid(),
                'categorie_id' => $categorie->id,
                'description' => $produit['description'],
                'prix' => $produit['prix'],
                'stock' => $produit['stock'],
                'personnalisable' => $produit['personnalisable'],
                'badge' => $produit['badge'],
                'materiaux' => $produit['materiaux'],
                'actif' => true,
                'image' => null,
                'video' => null,
            ]);
        }
    }
}