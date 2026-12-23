<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\MasterSheetController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Super Admin & Developer: View Users
    Route::middleware('role:Super Admin|Developer')->group(function () {
        Route::get('/users', [UserController::class, 'index'])
            ->name('users.index');
    });

    // Super Admin Only: Create & Delete Users
    Route::middleware('role:Super Admin')->group(function () {
        Route::post('/users', [UserController::class, 'store'])
            ->name('users.store');

        Route::delete('/users/{user}', [UserController::class, 'destroy'])
            ->name('users.destroy');
    });

    // Master Sheet Management
    Route::resource('master-sheets', MasterSheetController::class);
});

require __DIR__ . '/settings.php';
