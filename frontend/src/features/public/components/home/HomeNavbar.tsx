import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Menu, UserCircle, X } from "lucide-react";
import { useAuth } from "../../../../shared/hooks/useAuth";
import { useAuthStore } from "../../../../store/authStore";
import { ROUTES } from "../../../../routes/routePaths";
import { useLogout } from "../../../../shared/hooks/useLogout";

interface HomeNavbarProps {
  onNavigateDashboard?: () => void;
}

const HomeNavbar: React.FC<HomeNavbarProps> = ({ onNavigateDashboard }) => {
  const navigate = useNavigate();
  const { isAuthenticated, isPatient, isDoctor } = useAuth();
  const { user } = useAuthStore();
  const logout = useLogout();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getDashboardRoute = () => {
    if (isPatient) return ROUTES.patientDashboard;
    if (isDoctor) return ROUTES.doctorDashboard;
    return ROUTES.adminDashboard;
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link
          to={ROUTES.home}
          className="text-xl font-semibold text-gray-900"
        >
          Medigo
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to={ROUTES.findDoctors}
            className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-700"
          >
            Find Doctors
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  navigate(getDashboardRoute(), { replace: true });
                  onNavigateDashboard?.();
                }}
                className="rounded-full p-1 transition-all hover:bg-gray-100"
                title="Open account"
              >
                {user?.profilePhotoUrl ? (
                  <img
                    src={user.profilePhotoUrl}
                    alt="Profile"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <UserCircle size={36} className="text-gray-500" />
                )}
              </button>
              <button
                onClick={logout}
                className="flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-red-50 hover:text-red-700"
                aria-label="Logout"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to={ROUTES.login}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                Sign In
              </Link>
              <Link
                to={ROUTES.register}
                className="rounded-lg bg-[#1a73e8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#155fc0]"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <div className="px-4 py-4 space-y-3">
            <Link
              to={ROUTES.findDoctors}
              className="block min-h-11 rounded-lg px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Find Doctors
            </Link>
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => {
                    navigate(getDashboardRoute(), { replace: true });
                    setMobileMenuOpen(false);
                    onNavigateDashboard?.();
                  }}
                  className="flex min-h-11 w-full items-center gap-2 rounded-lg bg-[#1a73e8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#155fc0]"
                >
                  {user?.profilePhotoUrl ? (
                    <img
                      src={user.profilePhotoUrl}
                      alt="Profile"
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  ) : (
                    <UserCircle size={20} />
                  )}
                  Account
                </button>
                <button
                  onClick={logout}
                  className="min-h-11 w-full rounded-lg px-4 py-2 text-left text-red-700 transition-colors hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.login}
                  className="block min-h-11 rounded-lg px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to={ROUTES.register}
                  className="block min-h-11 rounded-lg bg-[#1a73e8] px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-[#155fc0]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default HomeNavbar;
