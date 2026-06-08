<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AvailabilityResource;
use App\Http\Resources\DoctorResource;
use App\Models\User;


class DoctorController extends Controller
{
    /**
     * Display all doctors
     */
    public function index()
    {
        $doctors = User::query()
        ->where('role', 'doctor')
        ->with('doctorProfile')
        ->paginate(12);

        return DoctorResource::collection($doctors);
    }

    /**
     * Display specific doctor
     */
    public function show(User $doctor)
    {
        if (!$doctor->isDoctor()){
            return response()->json([
                'message' => 'Doctor not found'
            ], 404);
        }

        $doctor->load(['doctorProfile', 'availabilities']);

        return response()->json([
            'data' => new DoctorResource($doctor),
            'availabilities' => AvailabilityResource::collection($doctor->availabilities),
        ]);
    }


}
