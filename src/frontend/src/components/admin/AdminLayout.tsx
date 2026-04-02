import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useIsAdmin } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Shield } from "lucide-react";

interface AdminLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function AdminLayout({ title, children }: AdminLayoutProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();

  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#111315] flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <Shield
            className="w-12 h-12 mx-auto mb-4"
            style={{ color: "#C9A84C" }}
          />
          <h2
            className="font-display font-bold text-2xl uppercase tracking-wide mb-3"
            style={{ color: "#C9A84C" }}
          >
            Admin Access
          </h2>
          <p className="text-white/60 text-sm mb-6">
            Please log in to access the management panel.
          </p>
          <button
            type="button"
            onClick={() => login()}
            disabled={isLoggingIn}
            className="btn-gold w-full"
            data-ocid="admin.primary_button"
          >
            {isLoggingIn ? "Logging in..." : "Log In"}
          </button>
          <div className="mt-4">
            <Link to="/" className="text-white/40 text-sm hover:text-primary">
              ← Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (checkingAdmin) {
    return (
      <div
        className="min-h-screen bg-[#111315] flex items-center justify-center"
        data-ocid="admin.loading_state"
      >
        <div className="text-white/50">Verifying access...</div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#111315] flex items-center justify-center px-4">
        <div className="text-center">
          <Shield className="w-12 h-12 mx-auto mb-4 text-red-500" />
          <h2 className="font-display font-bold text-2xl uppercase tracking-wide mb-3 text-red-400">
            Access Denied
          </h2>
          <p className="text-white/60 text-sm mb-6">
            You do not have admin privileges.
          </p>
          <button
            type="button"
            onClick={() => clear()}
            className="btn-gold-outline mr-4"
            data-ocid="admin.secondary_button"
          >
            Log Out
          </button>
          <Link to="/" className="btn-gold">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111315]">
      {/* Admin Header */}
      <header className="bg-[#0D0F11] border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-white/40 hover:text-primary transition-colors"
              data-ocid="admin.link"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <span
              className="font-display font-bold text-xl"
              style={{ color: "#C9A84C" }}
            >
              ROOH
            </span>
            <span className="text-white/30">/</span>
            <span className="text-white/70 text-sm">{title}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs px-2 py-1 border border-primary/40 text-primary uppercase tracking-widest">
              Admin
            </span>
            <button
              type="button"
              onClick={() => clear()}
              className="text-white/40 text-xs hover:text-primary transition-colors"
              data-ocid="admin.secondary_button"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Admin Nav Links */}
      <nav className="bg-[#1A1D1F] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-0 overflow-x-auto">
          {[
            { label: "Menus", to: "/admin/menus" },
            { label: "Events", to: "/admin/events" },
            { label: "Gallery", to: "/admin/gallery" },
            { label: "Reservations", to: "/admin/reservations" },
            { label: "Enquiries", to: "/admin/enquiries" },
            { label: "Messages", to: "/admin/messages" },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-white/50 hover:text-primary border-b-2 border-transparent hover:border-primary transition-all whitespace-nowrap"
              data-ocid="admin.link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
