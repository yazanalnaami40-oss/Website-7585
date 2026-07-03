import { Link } from "wouter";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";

const programs = [
  "STEM & Robotics Club",
  "Visual Arts & Music Programs",
  "School Garden & Environmental Ed.",
  "Reading Enrichment & Literacy Circles",
  "Physical Education & Health",
  "After-School Homework Help",
  "Special Education & Inclusion Services",
  "Student Council & Leadership",
];

const stats = [
  { value: "96%", label: "Graduation Rate" },
  { value: "14:1", label: "Student-Teacher Ratio" },
  { value: "4.8★", label: "Parent Satisfaction" },
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "'Inter', sans-serif" }}>
      <Header />

      {/* Page Hero */}
      <section style={{
        background: "linear-gradient(135deg, #0A192F 0%, #0D2240 100%)",
        paddingTop: 140,
        paddingBottom: 80,
        paddingLeft: 24,
        paddingRight: 24,
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
            OUR STORY
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", marginBottom: 16 }}>
            About Steele Heights
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 560, lineHeight: 1.7 }}>
            A proud institution since 2026, Steele Heights Elementary has been shaping minds, building character, and serving our community.
          </p>
        </div>
      </section>

      {/* History */}
      <section style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64, alignItems: "center" }}>
          <div>
            <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>OUR HISTORY</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, color: "#0A192F", marginBottom: 24, letterSpacing: "-0.02em" }}>
              Built on a Legacy<br />of Learning
            </h2>
            <p style={{ color: "#64748B", fontSize: 15, lineHeight: 1.9, marginBottom: 20 }}>
              Founded in 2026 by the Steele Heights Community Education Board, our school began as a single-building institution serving just 120 students from the surrounding neighborhood. From the very first day, our commitment was simple: give every child the tools to reach their potential.
            </p>
            <p style={{ color: "#64748B", fontSize: 15, lineHeight: 1.9, marginBottom: 20 }}>
              Over the decades, we have grown into a modern K–5 campus with state-of-the-art learning environments, a dedicated faculty of 42 educators, and a thriving student body of over 480 young learners.
            </p>
            <p style={{ color: "#64748B", fontSize: 15, lineHeight: 1.9 }}>
              We are more than a school — we are the heartbeat of this community, and we take that responsibility seriously every single day.
            </p>
            <div style={{ marginTop: 32, padding: "24px 28px", background: "#F1F5F9", borderLeft: "4px solid #B38B4D", borderRadius: "0 8px 8px 0" }}>
              <div style={{ color: "#B38B4D", fontSize: 32, fontWeight: 900, marginBottom: 4 }}>70+</div>
              <div style={{ color: "#64748B", fontSize: 13, fontWeight: 600 }}>YEARS OF EXCELLENCE</div>
            </div>
          </div>
          <div>
            <div style={{
              background: "linear-gradient(135deg, #0A192F, #0D2240)",
              borderRadius: 16,
              padding: 48,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}>
              <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>MISSION STATEMENT</div>
              <p style={{ color: "#E2E8F0", fontSize: 18, lineHeight: 1.8, fontStyle: "italic", fontWeight: 300 }}>
                "To inspire a lifelong love of learning in every student — building the academic skills, creative confidence, and strong moral character needed to thrive in a complex world."
              </p>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                {stats.map((s, i) => (
                  <div key={i}>
                    <div style={{ color: "#B38B4D", fontSize: 28, fontWeight: 900 }}>{s.value}</div>
                    <div style={{ color: "#94A3B8", fontSize: 12, marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section style={{ padding: "96px 24px", background: "#F1F5F9" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>WHAT WE OFFER</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, color: "#0A192F", letterSpacing: "-0.02em" }}>Programs & Initiatives</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {programs.map((prog, i) => (
              <div key={i} style={{
                background: "#fff",
                borderRadius: 10,
                padding: "20px 24px",
                border: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                gap: 14,
                transition: "all 0.2s",
              }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "#B38B4D";
                  el.style.boxShadow = "0 4px 16px rgba(10,25,47,0.06)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "#E2E8F0";
                  el.style.boxShadow = "none";
                }}
              >
                <div style={{ width: 8, height: 8, background: "#B38B4D", borderRadius: "50%", flexShrink: 0 }} />
                <span style={{ color: "#0A192F", fontSize: 14, fontWeight: 600 }}>{prog}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px", background: "#0A192F", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, color: "#fff", marginBottom: 16, letterSpacing: "-0.02em" }}>
            Become Part of Our Community
          </h2>
          <p style={{ color: "#94A3B8", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
            We welcome families from all backgrounds. Contact us to schedule a visit and see Steele Heights in action.
          </p>
          <Link href="/contact">
            <button style={{
              padding: "14px 36px",
              background: "#B38B4D",
              color: "#0A192F",
              border: "none",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "0.05em",
            }}>
              Schedule a Visit
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
