<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\MasterSheetController;
use App\Http\Controllers\RegistrationPaymentController;
use App\Http\Controllers\AccessInfoController;
use App\Http\Controllers\ActivityLogController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\TrashController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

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
    Route::get('/master-sheets/export/excel', [MasterSheetController::class, 'exportExcel'])
        ->name('master-sheets.export.excel');

    Route::get('/master-sheets/export/pdf', [MasterSheetController::class, 'exportPdf'])
        ->name('master-sheets.export.pdf');

    // Import Excel
    Route::post('/master-sheets/import', [MasterSheetController::class, 'importExcel'])
        ->name('master-sheets.import');

    // Download PDF for a specific Master Sheet
    Route::get(
        '/master-sheets/{master_sheet}/download',
        [MasterSheetController::class, 'downloadPdf']
    )->name('master-sheets.download');

    Route::resource('master-sheets', MasterSheetController::class);

    // Master Sheet Management
    Route::resource('master-sheets', MasterSheetController::class);

    // Registration Payment Management
    Route::get(
        '/registration-payments/export-excel',
        [RegistrationPaymentController::class, 'exportExcel']
    )->name('registration-payments.export-excel');

    Route::post(
        '/registration-payments/import-excel',
        [RegistrationPaymentController::class, 'importExcel']
    )->name('registration-payments.import-excel');

    Route::get(
        '/registration-payments/{registration_payment}/download',
        [RegistrationPaymentController::class, 'downloadPdf']
    )->name('registration-payments.download');

    // Registration Payment Management
    Route::resource(
        'registration-payments',
        RegistrationPaymentController::class
    );

    // Access Info Management
    Route::get(
        '/access-info/{accessInfo}/passwords',
        [AccessInfoController::class, 'revealPasswords']
    )->name('access-info.passwords');

    // Download PDF for a specific Access Info
    Route::get(
        '/access-info/{accessInfo}/pdf',
        [AccessInfoController::class, 'downloadPdf']
    )->name('access-info.pdf');

    // Access Info Management
    Route::resource('access-info', AccessInfoController::class);

    // Activity Log Management
    Route::get('/activity-logs', [ActivityLogController::class, 'index'])
        ->name('activity-logs.index');

    // Trash Management: Super Admin & Developer only
    Route::middleware('role:Super Admin|Developer')->group(function () {
        Route::get('/trash', [TrashController::class, 'index'])
            ->name('trash.index');

        Route::post('/trash/{module}/{id}/restore', [TrashController::class, 'restore'])
            ->name('trash.restore');

        Route::delete('/trash/{module}/{id}', [TrashController::class, 'forceDelete'])
            ->name('trash.force-delete');
    });
});

require __DIR__ . '/settings.php';
