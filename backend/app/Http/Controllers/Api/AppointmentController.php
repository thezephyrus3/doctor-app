<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AppointmentResource;
use App\Models\Appointment;
use App\Models\User;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    /**
     * List appointments — filtered by the authenticated user's role.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        $query = match ($user->role) {
            'patient' => Appointment::query()->where('patient_id', $user->id),
            'doctor'  => Appointment::query()->where('doctor_id', $user->id),
            'admin'   => Appointment::query(),
        };

        $appointments = $query
            ->with(['patient', 'doctor', 'doctor.doctorProfile'])
            ->orderBy('appointment_date', 'desc')
            ->paginate(10);

        return AppointmentResource::collection($appointments);
    }

    /**
     * Book a new appointment (patients only).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'doctor_id'        => 'required|exists:users,id',
            'appointment_date' => 'required|date|after:today',
            'start_time'       => 'required|date_format:H:i',
            'end_time'         => [
                'required',
                'date_format:H:i',
                function (string $attribute, mixed $value, \Closure $fail) use ($request) {
                    if ($value <= $request->start_time) {
                        $fail('The end time must be after the start time.');
                    }
                },
            ],
            'notes'            => 'nullable|string|max:1000',
        ]);

        // Verify the target user is actually a doctor
        $doctor = User::query()->find($validated['doctor_id']);

        if (!$doctor || !$doctor->isDoctor()) {
            return response()->json(['message' => 'The selected user is not a doctor.'], 422);
        }

        $appointment = Appointment::create([
            ...$validated,
            'patient_id' => $request->user()->id,
            'status'     => 'pending',
        ]);

        return new AppointmentResource(
            $appointment->load(['patient', 'doctor', 'doctor.doctorProfile'])
        );
    }

    /**
     * Show a single appointment.
     */
    public function show(Request $request, Appointment $appointment)
    {
        $this->authorizeAccess($request, $appointment);

        return new AppointmentResource(
            $appointment->load(['patient', 'doctor', 'doctor.doctorProfile'])
        );
    }

    /**
     * Update appointment status.
     * Doctors  → can confirm or complete
     * Patients → can only cancel
     * Admins   → can set any status
     */
    public function update(Request $request, Appointment $appointment)
    {
        $this->authorizeAccess($request, $appointment);

        $user = $request->user();

        $allowedStatuses = match ($user->role) {
            'doctor'  => ['confirmed', 'completed'],
            'patient' => ['cancelled'],
            'admin'   => ['pending', 'confirmed', 'cancelled', 'completed'],
        };

        $validated = $request->validate([
            'status' => 'required|in:' . implode(',', $allowedStatuses),
            'notes'  => 'sometimes|nullable|string|max:1000',
        ]);

        $appointment->fill($validated)->save();

        return new AppointmentResource(
            $appointment->load(['patient', 'doctor', 'doctor.doctorProfile'])
        );
    }

    /**
     * Delete an appointment (admin only, enforced in routes).
     */
    public function destroy(Appointment $appointment)
    {
        Appointment::query()->where('id', $appointment->id)->delete();

        return response()->json(['message' => 'Appointment deleted.']);
    }

    /**
     * Ensure the user has access to this appointment.
     */
    private function authorizeAccess(Request $request, Appointment $appointment): void
    {
        $user = $request->user();

        if ($user->isAdmin()) return;
        if ($user->isDoctor() && $appointment->doctor_id === $user->id) return;
        if ($user->isPatient() && $appointment->patient_id === $user->id) return;

        abort(403, 'You do not have access to this appointment.');
    }
}