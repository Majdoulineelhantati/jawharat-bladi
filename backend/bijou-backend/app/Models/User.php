<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory;

    protected $fillable = [
        'nom', 
        'email', 
        'password', 
        'role', 
        'telephone', 
        'adresse'
    ];

    protected $hidden = [
        'password', 
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    // العلاقة مع الطلبات
    public function commandes()
    {
        return $this->hasMany(Commande::class);
    }

    // العلاقة مع السلة
    public function panier()
    {
        return $this->hasOne(Panier::class);
    }

    // تحقق إذا كان المستخدم Admin
    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    // تحقق إذا كان المستخدم Client
    public function isClient()
    {
        return $this->role === 'client';
    }
}
