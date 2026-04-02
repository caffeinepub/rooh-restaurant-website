import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[#0D0F11] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div
              className="font-display font-bold text-3xl tracking-widest uppercase mb-4"
              style={{ color: "#C9A84C" }}
            >
              ROOH
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-2">
              Soulful Dining
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              A contemporary all-day dining destination fusing bold Indo-Chinese
              flavours with global culinary favourites.
            </p>
          </div>

          {/* Address & Contact */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#C9A84C" }}
            >
              Find Us
            </h4>
            <div className="mt-4 space-y-2">
              <p className="text-white/70 text-sm">VIBE Hotel Orchard</p>
              <p className="text-white/70 text-sm">550 Orchard Road</p>
              <p className="text-white/70 text-sm">Singapore 238826</p>
              <p className="text-white/50 text-sm mt-4">
                Mon – Sun: 7:00 AM – 10:00 PM
              </p>
              <p className="text-white/70 text-sm mt-2">+65 6000 0000</p>
              <p className="text-white/70 text-sm">info@rooh.sg</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#C9A84C" }}
            >
              Quick Links
            </h4>
            <nav className="mt-4 flex flex-col gap-2">
              {[
                { label: "Our Menu", to: "/menus" },
                { label: "Reservations", to: "/reservations" },
                { label: "Events", to: "/events" },
                { label: "Gallery", to: "/gallery" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-white/60 text-sm hover:text-primary transition-colors"
                  data-ocid="footer.link"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#C9A84C" }}
            >
              Follow Us
            </h4>
            <div className="mt-4 flex gap-3">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                aria-label="Twitter"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-white/40 text-xs">Admin Access:</p>
              <Link
                to="/admin/menus"
                className="text-white/30 text-xs hover:text-primary/60 transition-colors"
                data-ocid="footer.link"
              >
                Management Panel →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/30 text-sm">
            © {currentYear}. Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
