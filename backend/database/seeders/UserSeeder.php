<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\DoctorProfile;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::create([
            'name'     => 'Admin User',
            'email'    => 'admin@example.com',
            'password' => Hash::make('password'),
            'role'     => 'admin',
        ]);

        // Doctors
        $doctors = [
            [
                'name' => 'Dr. Sarah Johnson',
                'email' => 'sarah@example.com',
                'specialization' => 'Cardiology',
                'bio' => 'Board-certified cardiologist with 15 years of experience.',
                'fee' => 150.00,
            ],
            [
                'name' => 'Dr. Michael Chen',
                'email' => 'michael@example.com',
                'specialization' => 'Pediatrics',
                'bio' => 'Specialising in children\'s health and development.',
                'fee' => 120.00,
            ],
            [
                'name' => 'Dr. Emily Davis',
                'email' => 'emily@example.com',
                'specialization' => 'Dermatology',
                'bio' => 'Expert in skin conditions and cosmetic dermatology.',
                'fee' => 110.00,
            ],
            [
                'name' => 'Dr. James Wilson',
                'email' => 'james@example.com',
                'specialization' => 'Orthopedics',
                'bio' => 'Specialist in bone, joint, and musculoskeletal injuries.',
                'fee' => 140.00,
            ],
            [
                'name' => 'Dr. Olivia Martinez',
                'email' => 'olivia@example.com',
                'specialization' => 'Gynecology',
                'bio' => 'Focuses on women’s reproductive health.',
                'fee' => 130.00,
            ],
            [
                'name' => 'Dr. Daniel Brown',
                'email' => 'daniel@example.com',
                'specialization' => 'Neurology',
                'bio' => 'Treats brain, spine, and nervous system disorders.',
                'fee' => 180.00,
            ],
            [
                'name' => 'Dr. Sophia Taylor',
                'email' => 'sophia@example.com',
                'specialization' => 'Psychiatry',
                'bio' => 'Mental health specialist for anxiety and depression.',
                'fee' => 110.00,
            ],
            [
                'name' => 'Dr. William Anderson',
                'email' => 'william@example.com',
                'specialization' => 'Oncology',
                'bio' => 'Cancer treatment specialist.',
                'fee' => 200.00,
            ],
            [
                'name' => 'Dr. Ava Thomas',
                'email' => 'ava@example.com',
                'specialization' => 'Ophthalmology',
                'bio' => 'Eye care and vision correction specialist.',
                'fee' => 95.00,
            ],
            [
                'name' => 'Dr. Benjamin Harris',
                'email' => 'benjamin@example.com',
                'specialization' => 'Urology',
                'bio' => 'Urinary tract and male reproductive health.',
                'fee' => 125.00,
            ],
            [
                'name' => 'Dr. Mia Clark',
                'email' => 'mia@example.com',
                'specialization' => 'Endocrinology',
                'bio' => 'Hormone and diabetes specialist.',
                'fee' => 135.00,
            ],
            [
                'name' => 'Dr. Lucas Lewis',
                'email' => 'lucas@example.com',
                'specialization' => 'Gastroenterology',
                'bio' => 'Digestive system specialist.',
                'fee' => 150.00,
            ],
            [
                'name' => 'Dr. Charlotte Walker',
                'email' => 'charlotte@example.com',
                'specialization' => 'Rheumatology',
                'bio' => 'Autoimmune and arthritis treatment.',
                'fee' => 145.00,
            ],
            [
                'name' => 'Dr. Henry Hall',
                'email' => 'henry@example.com',
                'specialization' => 'Pulmonology',
                'bio' => 'Lung and respiratory specialist.',
                'fee' => 155.00,
            ],
            [
                'name' => 'Dr. Amelia Allen',
                'email' => 'amelia@example.com',
                'specialization' => 'Nephrology',
                'bio' => 'Kidney disease specialist.',
                'fee' => 160.00,
            ],
            [
                'name' => 'Dr. Elijah Young',
                'email' => 'elijah@example.com',
                'specialization' => 'General Surgery',
                'bio' => 'Performs surgical procedures.',
                'fee' => 170.00,
            ],
        ];

        foreach ($doctors as $doc) {
            $user = User::create([
                'name'     => $doc['name'],
                'email'    => $doc['email'],
                'password' => Hash::make('password'),
                'role'     => 'doctor',
            ]);

            DoctorProfile::create([
                'user_id' => $user->id,
                'specialization' => $doc['specialization'],
                'bio' => $doc['bio'],
                'consultation_fee' => $doc['fee'],
            ]);
        }

        // Patient
        User::create([
            'name'     => 'John Patient',
            'email'    => 'patient@example.com',
            'password' => Hash::make('password'),
            'role'     => 'patient',
        ]);
    }
}