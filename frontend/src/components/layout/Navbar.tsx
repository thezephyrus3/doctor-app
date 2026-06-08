import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { logout } from "@/api/auth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AtSign, Hospital } from "lucide-react";

export default function Navbar() {
  const { user, isAuthenticated, clearAuth } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      clearAuth();
      navigate("/login");
    }
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <nav className="border-b bg-white px-6 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-blue-600"
        >
          <Hospital />
          Book
          <AtSign />
          Doc
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/register-doctor"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Register Doctor
                </Link>
              )}

              <Link
                to="/doctors"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Doctors
              </Link>

              {user.role === "patient" && (
                <Link
                  to="/my-appointments"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  My Appointments
                </Link>
              )}

              {user.role === "doctor" && (
                <>
                  <Link
                    to="/doctor/appointments"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Appointments
                  </Link>
                  <Link
                    to="/doctor/profile"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    My Profile
                  </Link>
                </>
              )}

              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{user.name}</span>
              </div>

              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
