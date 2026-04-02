import { useActor } from "@/hooks/useActor";
import { useQuery } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "MENU", to: "/menus" },
  { label: "RESERVATIONS", to: "/reservations" },
  { label: "EVENTS", to: "/events" },
  { label: "GALLERY", to: "/gallery" },
  { label: "CONTACT", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { actor, isFetching } = useActor();

  const { data: isAdmin } = useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  // biome-ignore lint/correctness/useExhaustiveDependencies: close on path change
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#111315]/97 backdrop-blur-sm shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0" data-ocid="nav.link">
            <span
              className="font-display font-bold text-2xl lg:text-3xl tracking-widest uppercase"
              style={{ color: "#C9A84C" }}
            >
              ROOH
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-200 ${
                  currentPath === link.to
                    ? "text-primary"
                    : "text-white/80 hover:text-primary"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin/menus"
                className="text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground opacity-60 hover:opacity-100 transition-opacity"
                data-ocid="nav.link"
              >
                ADMIN
              </Link>
            )}
          </nav>

          {/* Book a Table Button */}
          <div className="hidden lg:block">
            <Link
              to="/reservations"
              className="btn-gold text-xs tracking-widest"
              data-ocid="nav.primary_button"
            >
              BOOK A TABLE
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#111315] border-t border-white/10">
          <div className="px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-bold uppercase tracking-widest py-2 ${
                  currentPath === link.to ? "text-primary" : "text-white/80"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/reservations"
              className="btn-gold text-xs tracking-widest mt-2 text-center"
              data-ocid="nav.primary_button"
            >
              BOOK A TABLE
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
