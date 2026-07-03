import { useState } from "react";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";

const departments = ["All", "Administration", "Teachers", "Physical Education", "Support Staff"];

const staff = [
  { name: "Dr. Chris Hubert", title: "Superintendent", dept: "Administration" },
  { name: "Mr. Johnson", title: "Principal", dept: "Administration" },
  { name: "Mr. Solomon", title: "Vice Principal", dept: "Administration" },
  { name: "Mr. John Doe", title: "Board Member & Community Manager", dept: "Administration" },
  { name: "Dr. Leon Jackson", title: "Board Member", dept: "Administration" },
  { name: "Mr. Smith", title: "Board Member", dept: "Administration" },
  { name: "Mr. Chris", title: "Board Member", dept: "Administration" },
  { name: "Mr. Romero", title: "Board Member", dept: "Administration" },
  { name: "Mr. Montgomery", title: "Receptionist", dept: "Administration" },
  { name: "Mr. Anthony", title: "English Teacher", dept: "Teachers" },
  { name: "Mr. Curry", title: "Social Studies Teacher", dept: "Teachers" },
  { name: "Mr. Adam", title: "Science Teacher", dept: "Teachers" },
  { name: "Ms. Angel", title: "Art Teacher", dept: "Teachers" },
  { name: "Mr. Johnes", title: "Coach", dept: "Physical Education" },
  { name: "Mr. Swain", title: "Coach", dept: "Physical Education" },
  { name: "Mr. Woody", title: "School Counselor", dept: "Support Staff" },
  { name: "Mr. Darren", title: "Security", dept: "Support Staff" },
  { name: "Mr. Robert", title: "SRO (Security)", dept: "Support Staff" },
  { name: "Mr. Buckley", title: "SRO (Security)", dept: "Support Staff" },
];

function getInitials(name: string) {
  return name
    .replace(/Dr\.|Mr\.|Ms\.|Mrs\./, "")
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const deptColors: Record<string, { bg: string; text: string }> = {
  Administration: { bg: "#0A192F", text: "#B38B4D" },
  Teachers: { bg: "#166534", text: "#86EFAC" },
  "Physical Education": { bg: "#7C3AED", text: "#DDD6FE" },
  "Support Staff": { bg: "#1D4ED8", text: "#BFDBFE" },
};

export default function StaffPage() {
  const [activeDept, setActiveDept] = useState("All");

  const filtered = activeDept === "All" ? staff : staff.filter((s) => s.dept === activeDept);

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
            HUMAN FACULTY
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", marginBottom: 16 }}>
            Our Staff
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 480, lineHeight: 1.7 }}>
            Meet the dedicated educators and staff who make Steele Heights an extraordinary place to learn.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#F1F5F9", flex: 1 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Filter */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setActiveDept(dept)}
                style={{
                  padding: "8px 20px",
                  borderRadius: 20,
                  border: activeDept === dept ? "none" : "1px solid #E2E8F0",
                  background: activeDept === dept ? "#0A192F" : "#fff",
                  color: activeDept === dept ? "#B38B4D" : "#64748B",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  transition: "all 0.2s",
                }}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Staff Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
            {filtered.map((member, i) => {
              const colors = deptColors[member.dept] || { bg: "#0A192F", text: "#B38B4D" };
              return (
                <div key={i} style={{
                  background: "#fff",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = "0 8px 24px rgba(10,25,47,0.08)";
                    el.style.transform = "translateY(-4px)";
                    el.style.borderColor = "#B38B4D";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = "none";
                    el.style.transform = "translateY(0)";
                    el.style.borderColor = "#E2E8F0";
                  }}
                >
                  {/* Avatar */}
                  <div style={{
                    width: 72, height: 72,
                    borderRadius: "50%",
                    background: colors.bg,
                    color: colors.text,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, fontWeight: 800,
                    marginBottom: 16,
                    border: "3px solid #E2E8F0",
                  }}>
                    {getInitials(member.name)}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#0A192F", marginBottom: 6 }}>{member.name}</div>
                  <div style={{ fontSize: 13, color: "#64748B", marginBottom: 12 }}>{member.title}</div>
                  <span style={{
                    background: colors.bg,
                    color: colors.text,
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: 20,
                    letterSpacing: "0.08em",
                  }}>
                    {member.dept.toUpperCase()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
