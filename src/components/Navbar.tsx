import { Link, useNavigate } from '@tanstack/react-router';
import { Sparkles, Camera, Heart, Zap, LogOut, User } from 'lucide-react';
import { useAuth } from './AuthContext';

export default function Navbar() {
  const { user, logout, userState } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate({ to: '/' });
    } catch (err) {
      console.error('Error signing out:', err);
    }
  };

  const nameInitial = userState?.profile?.name 
    ? userState.profile.name.charAt(0).toUpperCase() 
    : user?.email?.charAt(0).toUpperCase() || 'U';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2ECC71]/15 text-[#2ECC71]">
            <div className="relative">
              <Camera className="h-5 w-5 stroke-[2.25]" />
              <Zap className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 fill-[#2ECC71] text-[#2ECC71] animate-pulse" />
            </div>
          </div>
          <div>
            <span className="font-sans text-xl font-bold tracking-tight text-gray-900">
              Fit<span className="text-[#2ECC71]">Lens</span>
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-widest text-gray-400 font-mono -mt-1">
              AI Vision Plan
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {!user ? (
            <>
              <a
                href="#features"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-[#2ECC71]"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-[#2ECC71]"
              >
                How It Works
              </a>
              <a
                href="#testimonials"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-[#2ECC71]"
              >
                Success Stories
              </a>
            </>
          ) : (
            <>
              <Link
                to="/my-plan"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-[#2ECC71]"
                activeProps={{ className: 'text-[#2ECC71] font-semibold' }}
              >
                My Dashboard
              </Link>
              <Link
                to="/create-plan"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-[#2ECC71]"
                activeProps={{ className: 'text-[#2ECC71] font-semibold' }}
              >
                {userState?.profile ? 'Update Profile' : 'Design My Plan'}
              </Link>
            </>
          )}
        </nav>

        {/* CTA Button / User Profile */}
        <div className="flex items-center gap-4">
          {!user ? (
            <Link
              to="/create-plan"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#2ECC71] px-5 text-sm font-medium text-white shadow-md shadow-emerald-500/10 transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98]"
            >
              Get Started
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              {/* Profile Bubble */}
              <div className="flex items-center gap-2 bg-emerald-50 pl-2.5 pr-3.5 py-1.5 rounded-full border border-emerald-100/50">
                <div className="h-6.5 w-6.5 rounded-full bg-[#2ECC71] text-white flex items-center justify-center text-xs font-bold font-sans">
                  {nameInitial}
                </div>
                <span className="text-xs font-semibold text-gray-700 max-w-[90px] truncate">
                  {userState?.profile?.name || user?.email?.split('@')[0]}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Log Out"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
