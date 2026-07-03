import { useState } from "react";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";

const categories = ["All", "Academic", "Arts", "Sports", "Community", "General"];

const allNews = [
  {
    id: 1,
    category: "Sports",
    date: "Jun 5, 2026",
    title: "End-of-Year Field Day: Register by June 20th",
    excerpt: "Field Day is June 27th! Students will enjoy outdoor activities, team competitions, and a picnic lunch. Volunteer sign-ups open until June 20th.",
    author: "Coach Darnell Frost",
  },
  {
    id: 2,
    category: "Academic",
    date: "May 28, 2026",
    title: "5th Grade Honors Assembly — Celebrating Our Scholars",
    excerpt: "Join us as we recognize our outstanding 5th-grade students for their academic achievements throughout the year. All families welcome.",
    author: "Mr. Johnson",
  },
  {
    id: 3,
    category: "Community",
    date: "May 15, 2026",
    title: "Spring Book Fair: A Reading Celebration",
    excerpt: "Our annual Spring Book Fair was a tremendous success! Over 300 books were sold, supporting our school library fund.",
    author: "Mr. Anthony",
  },
  {
    id: 4,
    category: "Arts",
    date: "Apr 30, 2026",
    title: "Student Art Show Showcases Incredible Talent",
    excerpt: "The hallways of Steele Heights were transformed into an art gallery as students displayed their creative masterpieces from this semester.",
    author: "Arts Department",
  },
  {
    id: 5,
    category: "General",
    date: "Apr 10, 2026",
    title: "School Safety Drill Results — Top Marks",
    excerpt: "We are proud to announce that our recent safety drill was completed with excellent results. Our staff and students showed outstanding preparedness.",
    author: "Dr. Chris Hubert",
  },
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? allNews
    : allNews.filter((n) => n.category === activeCategory);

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
            COMMUNITY PULSE
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", marginBottom: 16 }}>
            News & Announcements
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 480, lineHeight: 1.7 }}>
            Stay up to date with the latest happenings at Steele Heights Elementary.
          </p>
        </div>
      </section>

      {/* Filter + News */}
      <section style={{ padding: "64px 24px", background: "#F1F5F9", flex: 1 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Filter */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "8px 20px",
                  borderRadius: 20,
                  border: activeCategory === cat ? "none" : "1px solid #E2E8F0",
                  background: activeCategory === cat ? "#0A192F" : "#fff",
                  color: activeCategory === cat ? "#B38B4D" : "#64748B",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* News Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
            {filtered.map((item) => (
              <div key={item.id} style={{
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
                  <p style={{ color: "#64748B", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{item.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#94A3B8", fontSize: 12 }}>By {item.author}</span>
                    <button style={{
                      color: "#B38B4D",
                      fontSize: 13,
                      fontWeight: 600,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}>
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 24px", color: "#94A3B8" }}>
              No news in this category yet.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
