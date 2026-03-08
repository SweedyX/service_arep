<?php

namespace App\Http\Controllers;

use App\Models\AppelOffre;
use App\Models\Societe;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SocieteController extends Controller
{
    public function store(Request $request, AppelOffre $appel_offre): JsonResponse
    {
        $validated = $request->validate([
            'nom' => ['required', 'string', 'max:255'],
            'montant_offre' => ['nullable', 'numeric', 'min:0'],
        ]);

        $validated['appel_offre_id'] = $appel_offre->id;
        $societe = Societe::create($validated);

        return response()->json($societe, 201);
    }

    public function update(Request $request, Societe $societe): JsonResponse
    {
        $validated = $request->validate([
            'nom' => ['sometimes', 'string', 'max:255'],
            'montant_offre' => ['nullable', 'numeric', 'min:0'],
        ]);

        $societe->update($validated);

        return response()->json($societe);
    }

    public function destroy(Societe $societe): JsonResponse
    {
        $societe->delete();

        return response()->json(['message' => 'Société supprimée']);
    }
}
