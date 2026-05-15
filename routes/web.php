<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::get('/custom-page', [\App\Http\Controllers\CustomPageController::class, 'index'])->name('custom-page.index');
Route::post('/custom-page', [\App\Http\Controllers\CustomPageController::class, 'store'])->name('custom-page.store');
Route::get('/custom-page/edit/{id}', [\App\Http\Controllers\CustomPageController::class, 'edit'])->name('custom-page.edit');
Route::post('/custom-page/{id}', [\App\Http\Controllers\CustomPageController::class, 'update'])->name('custom-page.update');


Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
