<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AvailabilityResource;
use App\Models\Availability;
use Illuminate\Http\Request;

class AvailabilityController extends Controller
{
    /**
     * List the authenticated doctor's availabilities.
     */
    public function index(Request $request)
    {
        $availabilities = $request->user()
            ->availabilities()
            ->orderBy('day_of_week')
            ->get();

        return AvailabilityResource::collection($availabilities);
    }

    /**
     * Add a new availability slot.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'day_of_week' => 'required|in:monday,tuesday,wednesday,thursday,friday,saturday,sunday',
            'start_time'  => 'required|date_format:H:i',
            'end_time'    => [
                'required',
                'date_format:H:i',
                function (string $attribute, mixed $value, \Closure $fail) use ($request) {
                    if ($value <= $request->start_time) {
                        $fail('The end time must be after the start time.');
                    }
                },
            ],
        ]);

        $availability = $request->user()->availabilities()->create($validated);

        return new AvailabilityResource($availability);
    }

    /**
     * Update an availability slot.
     */
    public function update(Request $request, Availability $availability)
    {
        $this->authorizeOwnership($request, $availability);

        $validated = $request->validate([
            'day_of_week' => 'sometimes|in:monday,tuesday,wednesday,thursday,friday,saturday,sunday',
            'start_time'  => 'sometimes|date_format:H:i',
            'end_time'    => [
                'sometimes',
                'date_format:H:i',
                function (string $attribute, mixed $value, \Closure $fail) use ($request) {
                    if ($value <= $request->start_time) {
                        $fail('The end time must be after the start time.');
                    }
                },
            ],
        ]);

        $availability->fill($validated)->save();

        return new AvailabilityResource($availability);
    }

    /**
     * Delete an availability slot.
     */
    public function destroy(Request $request, Availability $availability)
    {
        $this->authorizeOwnership($request, $availability);

        Availability::query()->where('id', $availability->id)->delete();

        return response()->json(['message' => 'Availability deleted.']);
    }

    /**
     * Ensure the doctor can only modify their own availability slots.
     */
    private function authorizeOwnership(Request $request, Availability $availability): void
    {
        if ($availability->doctor_id !== $request->user()->id) {
            abort(403, 'You do not own this availability slot.');
        }
    }
}