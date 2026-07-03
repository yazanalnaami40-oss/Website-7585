import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/staff", label: "Staff" },
  { href: "/enroll", label: "Enroll" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [location, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Don't render header on portal/login pages
  if (location.startsWith("/portal") || location === "/login") return null;

  return (
    <header
      style={{
        backgroundColor: scrolled ? "rgba(10,25,47,0.97)" : "#0A192F",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
        transition: "all 0.3s ease",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          {/* Logo */}
          <Link href="/">
            <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
              <img
                src="/steele-logo.webp"
                alt="Steele Heights Logo"
                style={{ width: 42, height: 42, objectFit: "contain" }}
              />
              <div>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: 14, letterSpacing: "0.08em", lineHeight: 1.2 }}>
                  STEELE HEIGHTS
                </div>
                <div style={{ color: "#B38B4D", fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  ELEMENTARY SCHOOL
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="hidden-mobile">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  style={{
                    padding: "8px 14px",
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    color: location === link.href ? "#B38B4D" : "#CBD5E1",
                    borderBottom: location === link.href ? "2px solid #B38B4D" : "2px solid transparent",
                    transition: "all 0.2s",
                    cursor: "pointer",
                    display: "block",
                  }}
                  onMouseEnter={(e) => {
                    if (location !== link.href) (e.target as HTMLElement).style.color = "#B38B4D";
                  }}
                  onMouseLeave={(e) => {
                    if (location !== link.href) (e.target as HTMLElement).style.color = "#CBD5E1";
                  }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Login Buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="hidden-mobile">
            <button
              onClick={() => setLocation("/login?role=staff")}
              style={{
                padding: "7px 14px",
                fontSize: 12,
                fontWeight: 600,
                color: "#CBD5E1",
                border: "1px solid rgba(203,213,225,0.3)",
                borderRadius: 6,
                background: "transparent",
                cursor: "pointer",
                letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.borderColor = "#B38B4D";
                (e.currentTarget).style.color = "#B38B4D";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.borderColor = "rgba(203,213,225,0.3)";
                (e.currentTarget).style.color = "#CBD5E1";
              }}
            >
              Staff Login
            </button>
            <button
              onClick={() => setLocation("/login?role=parent")}
              style={{
                padding: "7px 14px",
                fontSize: 12,
                fontWeight: 600,
                color: "#B38B4D",
                border: "1px solid #B38B4D",
                borderRadius: 6,
                background: "transparent",
                cursor: "pointer",
                letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.background = "#B38B4D";
                (e.currentTarget).style.color = "#0A192F";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.background = "transparent";
                (e.currentTarget).style.color = "#B38B4D";
              }}
            >
              Parent Login
            </button>
            <button
              onClick={() => setLocation("/login?role=student")}
              style={{
                padding: "7px 14px",
                fontSize: 12,
                fontWeight: 600,
                color: "#0A192F",
                border: "none",
                borderRadius: 6,
                background: "#B38B4D",
                cursor: "pointer",
                letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.background = "#D4A853";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.background = "#B38B4D";
              }}
            >
              Student Login
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ color: "#fff", background: "none", border: "none", cursor: "pointer", padding: 8 }}
            className="show-mobile"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ background: "#0A192F", borderTop: "1px solid rgba(179,139,77,0.2)", padding: "16px 24px 24px" }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div
                style={{
                  padding: "12px 0",
                  fontSize: 15,
                  fontWeight: 500,
                  color: location === link.href ? "#B38B4D" : "#CBD5E1",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  cursor: "pointer",
                }}
              >
                {link.label}
              </div>
            </Link>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
            <button
              onClick={() => setLocation("/login?role=staff")}
              style={{ padding: "10px", fontSize: 13, fontWeight: 600, color: "#CBD5E1", border: "1px solid rgba(203,213,225,0.3)", borderRadius: 6, background: "transparent", cursor: "pointer" }}
            >
              Staff Login
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setLocation("/login?role=parent")}
                style={{ flex: 1, padding: "10px", fontSize: 13, fontWeight: 600, color: "#B38B4D", border: "1px solid #B38B4D", borderRadius: 6, background: "transparent", cursor: "pointer" }}
              >
                Parent Login
              </button>
              <button
                onClick={() => setLocation("/login?role=student")}
                style={{ flex: 1, padding: "10px", fontSize: 13, fontWeight: 600, color: "#0A192F", border: "none", borderRadius: 6, background: "#B38B4D", cursor: "pointer" }}
              >
                Student Login
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
