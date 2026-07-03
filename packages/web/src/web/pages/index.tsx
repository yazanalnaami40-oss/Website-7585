import { Link } from "wouter";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";

const stats = [
  { value: "96%", label: "Graduation Rate", sublabel: "EXCELLENCE" },
  { value: "14:1", label: "Student–Teacher", sublabel: "RATIO" },
  { value: "480+", label: "Students Enrolled", sublabel: "" },
  { value: "42", label: "Dedicated Educators", sublabel: "" },
  { value: "PreK–5", label: "Grades Served", sublabel: "" },
  { value: "2026", label: "Est. Year", sublabel: "" },
];

const values = [
  {
    num: "01",
    title: "Academic Excellence",
    desc: "Rigorous, standards-aligned curriculum that challenges every learner and celebrates intellectual growth at each stage.",
  },
  {
    num: "02",
    title: "Character & Integrity",
    desc: "We cultivate empathy, honesty, and responsibility — preparing students not just for college, but for life.",
  },
  {
    num: "03",
    title: "Creative Inquiry",
    desc: "Arts, science, and exploration are woven into every subject. Curiosity is our classroom's most valued resource.",
  },
  {
    num: "04",
    title: "Community Partnership",
    desc: "Strong families and engaged neighbors are the pillars of our success. We grow together, always.",
  },
];

const news = [
  {
    category: "Sports",
    date: "Jun 5, 2026",
    title: "End-of-Year Field Day: Register by June 20th",
    excerpt: "Field Day is June 27th! Students will enjoy outdoor activities, team competitions, and a picnic lunch. Volunteer sign-ups open until June 20th.",
    author: "Coach Darnell Frost",
  },
];

const events = [
  { month: "JUN", day: "30", title: "5th Grade Graduation Ceremony", time: "10:00 AM – 11:30 AM", location: "Main Gymnasium", type: "ACADEMIC" },
  { month: "JUL", day: "1", title: "Last Day of School", time: "All Day", location: "All Classrooms", type: "HOLIDAY" },
  { month: "AUG", day: "20", title: "Back-to-School Parent Information Night", time: "6:00 PM – 8:00 PM", location: "Main Gymnasium", type: "PARENT MEETING" },
  { month: "AUG", day: "31", title: "First Day of School 2026–2027", time: "All Day", location: "All Classrooms", type: "ACADEMIC" },
];

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "'Inter', sans-serif" }}>
      <Header />

      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #0A192F 0%, #0D2240 50%, #0A192F 100%)",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: 72,
        }}
      >
        {/* Background pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(179,139,77,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(179,139,77,0.05) 0%, transparent 40%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: 0, right: 0,
          width: "40%", height: "100%",
          background: "linear-gradient(to left, rgba(179,139,77,0.03), transparent)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 24px", width: "100%" }}>
          <div style={{ maxWidth: 760 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              color: "#B38B4D", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.2em", textTransform: "uppercase",
              marginBottom: 24,
              padding: "6px 14px",
              border: "1px solid rgba(179,139,77,0.3)",
              borderRadius: 20,
              background: "rgba(179,139,77,0.05)",
            }}>
              EST. 2026 · STEELE HEIGHTS, OH
            </div>

            <h1 style={{
              fontSize: "clamp(48px, 8vw, 88px)",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: 24,
              animation: "fadeUp 0.7s ease forwards",
            }}>
              Architecting<br />
              <span style={{ color: "#B38B4D" }}>Tomorrow's</span><br />
              Leaders.
            </h1>

            <p style={{
              fontSize: 18,
              color: "#94A3B8",
              lineHeight: 1.8,
              marginBottom: 40,
              maxWidth: 560,
              animation: "fadeUp 0.7s 0.15s ease both",
              opacity: 0,
            }}>
              At Steele Heights Elementary, we believe every child carries the potential for greatness. We build the foundation — academically, socially, and creatively.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, animation: "fadeUp 0.7s 0.3s ease both", opacity: 0 }}>
              <Link href="/about">
                <button style={{
                  padding: "14px 32px",
                  background: "#B38B4D",
                  color: "#0A192F",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.05em",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.background = "#C9A96E"}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.background = "#B38B4D"}
                >
                  Discover Our School
                </button>
              </Link>
              <Link href="/contact">
                <button style={{
                  padding: "14px 32px",
                  background: "transparent",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.05em",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={(e) => { (e.target as HTMLElement).style.borderColor = "#B38B4D"; (e.target as HTMLElement).style.color = "#B38B4D"; }}
                  onMouseLeave={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)"; (e.target as HTMLElement).style.color = "#fff"; }}
                >
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: "#0A192F", borderTop: "1px solid rgba(179,139,77,0.2)", borderBottom: "1px solid rgba(179,139,77,0.2)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 0 }}>
            {stats.map((stat, i) => (
              <div key={i} style={{
                padding: "28px 20px",
                textAlign: "center",
                borderRight: i < stats.length - 1 ? "1px solid rgba(179,139,77,0.15)" : "none",
              }}>
                {stat.sublabel && (
                  <div style={{ color: "#B38B4D", fontSize: 9, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 4 }}>{stat.sublabel}</div>
                )}
                <div style={{ color: "#fff", fontSize: 26, fontWeight: 800 }}>{stat.value}</div>
                <div style={{ color: "#64748B", fontSize: 11, marginTop: 4 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
              OUR FOUNDATION
            </div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 900, color: "#0A192F", marginBottom: 20, letterSpacing: "-0.02em" }}>
              Mission &<br />Values
            </h2>
            <p style={{ color: "#64748B", fontSize: 16, lineHeight: 1.8, maxWidth: 560 }}>
              At Steele Heights Elementary, our mission is to inspire a lifelong love of learning in every student. We create a safe, nurturing environment where academic achievement, creative expression, and strong character develop together.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {values.map((v, i) => (
              <div key={i} style={{
                padding: 32,
                border: "1px solid #E2E8F0",
                borderRadius: 12,
                background: "#fff",
                transition: "all 0.2s",
                cursor: "default",
              }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 8px 32px rgba(10,25,47,0.1)";
                  el.style.borderColor = "#B38B4D";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "none";
                  el.style.borderColor = "#E2E8F0";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div style={{ color: "#B38B4D", fontSize: 32, fontWeight: 900, marginBottom: 16, opacity: 0.4 }}>{v.num}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0A192F", marginBottom: 12 }}>{v.title}</h3>
                <p style={{ color: "#64748B", fontSize: 14, lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section style={{ padding: "96px 24px", background: "#F1F5F9" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
                COMMUNITY PULSE
              </div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, color: "#0A192F", letterSpacing: "-0.02em" }}>Latest News</h2>
            </div>
            <Link href="/news">
              <span style={{ color: "#B38B4D", fontWeight: 600, fontSize: 14, cursor: "pointer", letterSpacing: "0.04em" }}>View All News →</span>
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {news.map((item, i) => (
              <div key={i} style={{
                background: "#fff",
                borderRadius: 12,
                overflow: "hidden",
                border: "1px solid #E2E8F0",
                transition: "all 0.2s",
              }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 8px 32px rgba(10,25,47,0.08)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div style={{ height: 6, background: "#B38B4D" }} />
                <div style={{ padding: 28 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
                    <span style={{ background: "#0A192F", color: "#B38B4D", fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 20, letterSpacing: "0.1em" }}>
                      {item.category.toUpperCase()}
                    </span>
                    <span style={{ color: "#94A3B8", fontSize: 12 }}>{item.date}</span>
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0A192F", marginBottom: 12, lineHeight: 1.4 }}>{item.title}</h3>
                  <p style={{ color: "#64748B", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{item.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#94A3B8", fontSize: 12 }}>By {item.author}</span>
                    <span style={{ color: "#B38B4D", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Read More →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
                SCHOOL CALENDAR
              </div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, color: "#0A192F", letterSpacing: "-0.02em" }}>Upcoming Events</h2>
            </div>
            <Link href="/events">
              <span style={{ color: "#B38B4D", fontWeight: 600, fontSize: 14, cursor: "pointer", letterSpacing: "0.04em" }}>Full Calendar →</span>
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {events.map((ev, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "20px 28px",
                border: "1px solid #E2E8F0",
                borderRadius: 12,
                background: "#fff",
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
                <div style={{ textAlign: "center", minWidth: 56, background: "#0A192F", borderRadius: 10, padding: "10px 8px" }}>
                  <div style={{ color: "#B38B4D", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em" }}>{ev.month}</div>
                  <div style={{ color: "#fff", fontSize: 24, fontWeight: 900, lineHeight: 1 }}>{ev.day}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#0A192F", marginBottom: 4 }}>{ev.title}</div>
                  <div style={{ fontSize: 13, color: "#64748B" }}>{ev.time} · {ev.location}</div>
                </div>
                <span style={{ background: "#F1F5F9", color: "#0A192F", fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 20, letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
                  {ev.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment CTA */}
      <section style={{
        background: "linear-gradient(135deg, #0A192F 0%, #0D2240 100%)",
        padding: "96px 24px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 70% 50%, rgba(179,139,77,0.1) 0%, transparent 60%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>
            JOIN OUR COMMUNITY
          </div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 900, color: "#fff", marginBottom: 20, letterSpacing: "-0.02em" }}>
            Ready to enroll your child?
          </h2>
          <p style={{ color: "#94A3B8", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            We'd love to welcome your family to Steele Heights. Reach out to our office to schedule a tour or learn about our enrollment process.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact">
              <button style={{
                padding: "14px 32px",
                background: "#B38B4D",
                color: "#0A192F",
                border: "none",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}>
                Get in Touch
              </button>
            </Link>
            <Link href="/enroll">
              <button style={{
                padding: "14px 32px",
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}>
                Learn More
              </button>
            </Link>
          </div>
          <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
            <div style={{ color: "#64748B", fontSize: 13 }}>
              <span style={{ color: "#B38B4D", fontWeight: 600 }}>EMAIL</span><br />
              steeleheights.resp@gmail.com
            </div>
            <div style={{ color: "#64748B", fontSize: 13 }}>
              <span style={{ color: "#B38B4D", fontWeight: 600 }}>LOCATION</span><br />
              Redfield Elementary School RP on Roblox
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
