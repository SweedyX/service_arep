<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('appels_offres', function (Blueprint $table) {
            $table->dropColumn(['date_limite', 'statut']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('appels_offres', function (Blueprint $table) {
            $table->date('date_limite')->nullable()->after('date_publication');
            $table->string('statut', 20)->default('brouillon')->index()->after('estimation');
        });
    }
};
