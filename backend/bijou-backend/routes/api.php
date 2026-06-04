<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProduitController;
use App\Http\Controllers\Api\PanierController;
use App\Http\Controllers\Api\CommandeController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\WhatsappController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// ========== PUBLIC ROUTES (مفتوحة للكل) ==========

// Auth
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Products
Route::get('/produits', [ProduitController::class, 'index']);
Route::get('/produits/{slug}', [ProduitController::class, 'show']);
Route::get('/categories', [ProduitController::class, 'categories']);
Route::post('/whatsapp/contact', [WhatsappController::class, 'contact']);


// ========== PROTECTED ROUTES (خاصة بالمستخدمين المسجلين) ==========
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
    // Panier (Shopping Cart)
    Route::prefix('/panier')->group(function () {
        Route::get('/', [PanierController::class, 'index']);           // جلب السلة
        Route::post('/items', [PanierController::class, 'addItem']);   // إضافة منتج
        Route::delete('/items/{id}', [PanierController::class, 'removeItem']); // حذف منتج
        Route::delete('/', [PanierController::class, 'vider']);        // تفريغ السلة
    });
    
    // Commandes (Orders)
    Route::prefix('/commandes')->group(function () {
        Route::get('/', [CommandeController::class, 'index']);         // جلب جميع الطلبات
        Route::get('/{id}', [CommandeController::class, 'show']);      // جلب طلب واحد
        Route::post('/', [CommandeController::class, 'store']);        // إنشاء طلب جديد
    });
});


// ========== ADMIN ROUTES (خاصة بـ l'administrateur) ==========
Route::middleware(['auth:sanctum', 'admin'])->prefix('/admin')->group(function () {

    // Dashboard stats
    Route::get('/stats', [AdminController::class, 'stats']);
    
    // Commandes management
    Route::get('/commandes', [AdminController::class, 'commandes']);
    Route::patch('/commandes/{id}/statut', [AdminController::class, 'updateStatut']);
    
    // Clients management
    Route::get('/clients', [AdminController::class, 'clients']);
});