<?php

namespace App\Http\Controllers;

use App\Models\AppelOffre;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AppelOffreController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $appels = AppelOffre::query()->orderByDesc('date_publication')->get();

        return response()->json($appels);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'reference' => ['required', 'string', 'max:255', 'unique:appels_offres,reference'],
            'titre' => ['required', 'string', 'max:255'],
            'date_publication' => ['required', 'date'],
        ]);

        $appel = AppelOffre::create($validated);

        return response()->json($appel, 201);
    }

    public function show(AppelOffre $appels_offre): JsonResponse
    {
        $appels_offre->load('societes');

        return response()->json($appels_offre);
    }

    public function update(Request $request, AppelOffre $appels_offre): JsonResponse
    {
        $validated = $request->validate([
            'reference' => ['sometimes', 'string', 'max:255', 'unique:appels_offres,reference,' . $appels_offre->id],
            'titre' => ['sometimes', 'string', 'max:255'],
            'date_publication' => ['sometimes', 'date'],
            'estimation' => ['nullable', 'numeric', 'min:0'],
        ]);

        $appels_offre->update($validated);

        return response()->json($appels_offre);
    }

    public function destroy(AppelOffre $appels_offre): JsonResponse
    {
        $appels_offre->delete();

        return response()->json(['message' => 'Appel d\'offre supprimé']);
    }
}
