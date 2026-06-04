<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class WhatsappController extends Controller
{
    public function contact(Request $request)
    {
        $data = $request->validate([
            'product_id' => 'nullable',
            'product_name' => 'nullable|string|max:255',
            'message' => 'nullable|string|max:1000',
        ]);

        $phone = preg_replace('/\D+/', '', config('services.whatsapp.phone', env('WHATSAPP_PHONE', '212619439360')));
        $message = $data['message'] ?? 'Salam, bghit nswel 3la Jawharat Bladi.';

        if (! empty($data['product_name']) && ! Str::contains($message, $data['product_name'])) {
            $message .= "\nProduit: " . $data['product_name'];
        }

        return response()->json([
            'phone' => $phone,
            'message' => $message,
            'url' => 'https://wa.me/' . $phone . '?text=' . rawurlencode($message),
        ]);
    }
}
