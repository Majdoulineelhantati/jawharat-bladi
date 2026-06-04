<?php

namespace Database\Seeders;

use App\Models\Categorie;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorieSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['nom' => 'Sertis', 'description' => 'Bijoux sertis de pierres précieuses'],
            ['nom' => 'Douh', 'description' => 'Accessoires traditionnels en argent'],
            ['nom' => 'Or Brillé', 'description' => 'Bijoux en or brillant'],
            ['nom' => 'Amulettes', 'description' => 'Amulettes et talismans'],
            ['nom' => 'Bracelets', 'description' => 'Bracelets traditionnels'],
            ['nom' => 'Colliers', 'description' => 'Colliers et rassouls'],
        ];

        foreach ($categories as $categorie) {
            Categorie::create([
                'nom' => $categorie['nom'],
                'slug' => Str::slug($categorie['nom']),
                'description' => $categorie['description'],
                'image' => null,
            ]);
        }
    }
}