<?php

use App\Http\Controllers\AppelOffreController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\SocieteController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| This backend is API-only. All routes here are stateless and return JSON.
|
*/

Route::post('/login', LoginController::class);
Route::post('/register', RegisterController::class);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        $user = $request->user();
        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
        ]);
    });
    Route::post('/logout', function (Request $request) {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out']);
    });

    Route::apiResource('appels-offres', AppelOffreController::class);
    Route::post('appels-offres/{appel_offre}/societes', [SocieteController::class, 'store']);
    Route::match(['put', 'patch'], 'societes/{societe}', [SocieteController::class, 'update']);
    Route::delete('societes/{societe}', [SocieteController::class, 'destroy']);
});

// Health check for API
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'message' => 'API is running',
        'timestamp' => now()->toIso8601String(),
    ]);
});
