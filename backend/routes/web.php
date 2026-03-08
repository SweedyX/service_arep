<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes (API-only backend - minimal web routes)
|--------------------------------------------------------------------------
|
| This backend provides APIs only. Redirect root to API docs or health.
|
*/

Route::get('/', function () {
    return redirect('/api/health');
});
