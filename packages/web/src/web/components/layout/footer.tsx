import { Link } from "wouter";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0A192F", color: "#fff", paddingTop: 64, paddingBottom: 32 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <img src="/steele-logo.webp" alt="Logo" style={{ width: 40, height: 40, objectFit: "contain" }} />
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.08em" }}>STEELE HEIGHTS</div>
                <div style={{ color: "#B38B4D", fontSize: 10, fontWeight: 600, letterSpacing: "0.15em" }}>ELEMENTARY SCHOOL</div>
              </div>
            </div>
            <p style={{ color: "#94A3B8", fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>
              Architecting tomorrow through excellence in education, community, and character. Serving grades PreK–5 in the heart of Steele Heights.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>
              NAVIGATE
            </div>
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/news", label: "News" },
              { href: "/events", label: "Events" },
              { href: "/staff", label: "Staff" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link key={link.href} href={link.href}>
                <div style={{ color: "#94A3B8", fontSize: 13, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#B38B4D"}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.color = "#94A3B8"}
                >
                  {link.label}
                </div>
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>
              CONTACT
            </div>
            <div style={{ color: "#94A3B8", fontSize: 13, lineHeight: 1.8 }}>
              <div style={{ marginBottom: 8 }}>Redfield Elementary School RP</div>
              <div style={{ marginBottom: 8 }}>on Roblox</div>
              <div style={{ color: "#B38B4D" }}>steeleheights.resp@gmail.com</div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div style={{ color: "#64748B", fontSize: 12 }}>
            © 2026 Steele Heights Elementary School. All rights reserved.
          </div>
          <div style={{ color: "#64748B", fontSize: 12 }}>
            School Hours: Mon–Fri · 7:45 AM – 3:15 PM
          </div>
        </div>
      </div>
    </footer>
  );
}
