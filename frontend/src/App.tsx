import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/layout/ProtectedRoute";

// Auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import RegisterDoctor from "@/pages/auth/RegisterDoctor";

// Public
import DoctorList from "./pages/doctors/DoctorList";
import DoctorDetail from "./pages/doctors/DoctorDetail";

// Patient
import MyAppointments from "./pages/patient/MyAppointment";
import BookAppointment from "./pages/patient/BookAppointment";

// Doctor
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import ManageProfile from "./pages/doctor/ManageProfile";
import ManageAvailability from "./pages/doctor/ManageAvailability";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Navigate to="/doctors" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/doctors" element={<DoctorList />} />
            <Route path="/doctors/:id" element={<DoctorDetail />} />

            {/* Patient only */}
            <Route
              path="/my-appointments"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <MyAppointments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/book/:id"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <BookAppointment />
                </ProtectedRoute>
              }
            />

            {/* Doctor only */}
            <Route
              path="/doctor/appointments"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <DoctorAppointments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/profile"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <ManageProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/availability"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <ManageAvailability />
                </ProtectedRoute>
              }
            />

            {/* ADMIN ONLY */}
            <Route
              path="/register-doctor"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <RegisterDoctor />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route
              path="/unauthorized"
              element={
                <div className="flex min-h-[400px] items-center justify-center">
                  <p className="text-gray-500">
                    You are not authorized to view this page.
                  </p>
                </div>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
