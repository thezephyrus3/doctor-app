<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\DoctorProfileResource;
use Illuminate\Http\Request;

class DoctorProfileController extends Controller
{


    /**
     * Show authenticate doctor's profile
     */
    public function show(Request $request)
    {
        $doctor_profile = $request->user()->doctorProfile;

        if(!$doctor_profile){
            return response()->json([
                'message' => 'Profile not found'
            ], 404);
        }

        return new DoctorProfileResource($doctor_profile->load('user'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function upsert(Request $request)
    {
        $validated = $request->validate([
            'specialization' => 'required|string|max:255',
            'bio' => 'nullable|string',
            'consultation_fee' => 'required|numeric|min:0',
        ]);

        $doctor_profile = $request->user()->doctorProfile()->updateOrCreate([
            'user_id' => $request->user()->id
        ], $validated);


        return new DoctorProfileResource($doctor_profile->load('user'));
    }

}
