<?php

use App\Http\Controllers\Api\AppointmentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AvailabilityController;
use App\Http\Controllers\Api\DoctorController;
use App\Http\Controllers\Api\DoctorProfileController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    // ─── Public Routes ────────────────────────────────────────────────
    // No token required

    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);
    Route::get('/doctors',           [DoctorController::class, 'index']);
    Route::get('/doctors/{doctor}',  [DoctorController::class, 'show']);


    // ─── Authenticated Routes ─────────────────────────────────────────
    // Valid Sanctum token required for all routes below

    Route::middleware('auth:sanctum')->group(function () {

        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me',      [AuthController::class, 'me']);


        // ─── Patient Only ─────────────────────────────────────────────
        Route::middleware('role:patient')->group(function () {
            Route::post('/appointments', [AppointmentController::class, 'store']);
        });


        // ─── Doctor Only ──────────────────────────────────────────────
        Route::middleware('role:doctor')->group(function () {
            Route::get('/profile',  [DoctorProfileController::class, 'show']);
            Route::post('/profile', [DoctorProfileController::class, 'upsert']);

            Route::get('/availabilities',                    [AvailabilityController::class, 'index']);
            Route::post('/availabilities',                   [AvailabilityController::class, 'store']);
            Route::patch('/availabilities/{availability}',   [AvailabilityController::class, 'update']);
            Route::delete('/availabilities/{availability}',  [AvailabilityController::class, 'destroy']);
        });


        // ─── Patient + Doctor ─────────────────────────────────────────
        Route::middleware('role:patient,doctor')->group(function () {
            Route::get('/appointments',                  [AppointmentController::class, 'index']);
            Route::get('/appointments/{appointment}',    [AppointmentController::class, 'show']);
            Route::patch('/appointments/{appointment}',  [AppointmentController::class, 'update']);
        });


        // ─── Admin Only ───────────────────────────────────────────────
        Route::middleware('role:admin')->group(function () {
            Route::post('/register-doctor', [AuthController::class, 'registerDoctor']);
            Route::delete('/appointments/{appointment}', [AppointmentController::class, 'destroy']);
        });
    });
});