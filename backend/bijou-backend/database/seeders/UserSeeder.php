<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::create([
            'nom' => 'Admin',
            'email' => 'admin@example.com',
            'password' => Hash::make('password123'),
            'role' => 'admin',
            'telephone' => '0612345678',
            'adresse' => 'Casablanca, Maroc',
        ]);

        // Clients (5 utilisateurs normaux)
        for ($i = 1; $i <= 5; $i++) {
            User::create([
                'nom' => "Client $i",
                'email' => "client$i@example.com",
                'password' => Hash::make('password123'),
                'role' => 'client',
                'telephone' => '06' . rand(10000000, 99999999),
                'adresse' => "Adresse client $i",
            ]);
        }
    }
}