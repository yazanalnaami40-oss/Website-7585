import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../lib/auth-context";
import ChangePasswordModal from "../components/ChangePasswordModal";
import { BookOpen, ClipboardList, LogOut, ChevronRight, GraduationCap, Settings } from "lucide-react";
import { getStudentGrades, type StudentGrades } from "../lib/grades-store";

type Tab = "overview" | "academics" | "settings";

const NAVY = "#0A192F";
const GOLD = "#B38B4D";
const GOLD_LIGHT = "#D4A853";

const enrollmentApps = [
  { label: "2026–2027 Re-Enrollment Form", status: "Available", statusColor: "#22c55e", due: "Due Aug 1, 2026" },
  { label: "Kindergarten Registration", status: "Open", statusColor: "#3b82f6", due: "Due Jul 15, 2026" },
  { label: "Special Programs Application", status: "Closed", statusColor: "#94a3b8", due: "Closed Jun 1, 2026" },
];

const schoolInfo = [
  { label: "School Year", value: "2025–2026" },
  { label: "Grade Level", value: "K–5" },
  { label: "Office Hours", value: "Mon–Fri 8AM–4PM" },
  { label: "Main Office", value: "(555) 234-5678" },
  { label: "Principal", value: "Mr. Johnson" },
];

const SUBJECT_TEACHERS: Record<string, string> = {
  "English Language Arts": "Mr. Anthony",
  "Mathematics": "TBD",
  "Social Studies": "Mr. Curry",
  "Science": "TBD",
  "Physical Education": "Mr. Johnes",
};

export default function StudentPortal() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [tab, setTab] = useState<Tab>("overview");
  const [showChangePwd, setShowChangePwd] = useState(false);
  const [gradeData, setGradeData] = useState<StudentGrades | null>(null);

  useEffect(() => {
    if (user?.email) {
      setGradeData(getStudentGrades(user.email));
    }
  }, [user?.email]);

  // Refresh grades when switching to academics tab
  useEffect(() => {
    if (tab === "academics" && user?.email) {
      setGradeData(getStudentGrades(user.email));
    }
  }, [tab, user?.email]);

  function handleLogout() {
    logout();
    setLocation("/");
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4F8", fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      {/* Top Nav */}
      <header style={{ background: NAVY, borderBottom: `2px solid ${GOLD}`, position: "sticky", top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          {/* Left: logo + title */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src="/steele-logo.webp" alt="Steele Heights" style={{ width: 40, height: 40, objectFit: "contain" }} />
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 14, letterSpacing: "0.08em", lineHeight: 1.1 }}>STEELE HEIGHTS</div>
              <div style={{ color: GOLD, fontSize: 10, fontWeight: 700, letterSpacing: "0.2em" }}>STUDENT PORTAL</div>
            </div>
          </div>

          {/* Tabs */}
          <nav style={{ display: "flex", gap: 4 }}>
            {([
              { id: "overview", label: "Overview" },
              { id: "academics", label: "Academics" },
              { id: "settings", label: "Settings" },
            ] as { id: Tab; label: string }[]).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: "8px 20px",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  background: tab === t.id ? GOLD : "transparent",
                  color: tab === t.id ? NAVY : "#CBD5E1",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  textTransform: "uppercase",
                  transition: "all 0.2s",
                }}
              >
                {t.label}
              </button>
            ))}
          </nav>

          {/* Right: user + sign out */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{user?.name || "Student"}</div>
              <div style={{ color: "#94a3b8", fontSize: 11 }}>Student Account</div>
            </div>
            <button
              onClick={handleLogout}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "7px 14px", fontSize: 12, fontWeight: 600,
                color: "#ef4444", border: "1px solid rgba(239,68,68,0.4)",
                borderRadius: 6, background: "transparent", cursor: "pointer",
                letterSpacing: "0.04em", transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget).style.background = "rgba(239,68,68,0.1)"; }}
              onMouseLeave={(e) => { (e.currentTarget).style.background = "transparent"; }}
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {tab === "overview" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
            {/* Left: Enrollment Applications */}
            <div>
              {/* Welcome banner */}
              <div style={{
                background: `linear-gradient(135deg, ${NAVY} 0%, #112240 100%)`,
                borderRadius: 12, padding: "28px 32px", marginBottom: 24,
                border: `1px solid rgba(179,139,77,0.25)`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
                  <GraduationCap size={32} color={GOLD} />
                  <div>
                    <div style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>
                      Welcome back, {user?.name?.split(" ")[0] || "Student"}!
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 2 }}>
                      Steele Heights Elementary · 2025–2026 School Year
                    </div>
                  </div>
                </div>
              </div>

              {/* Enrollment Applications */}
              <div style={{ background: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: NAVY, display: "flex", alignItems: "center", gap: 8 }}>
                  <ClipboardList size={18} color={GOLD} />
                  Enrollment Applications
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {enrollmentApps.map((app, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "16px 18px", background: "#F8FAFC", borderRadius: 8,
                        border: "1px solid #E2E8F0", cursor: "pointer", transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.background = "#FFFBF5"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.background = "#F8FAFC"; }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: NAVY }}>{app.label}</div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>{app.due}</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{
                          padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                          background: app.statusColor + "20", color: app.statusColor, letterSpacing: "0.04em"
                        }}>
                          {app.status}
                        </span>
                        <ChevronRight size={16} color="#94a3b8" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div style={{ background: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", marginTop: 24 }}>
                <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: NAVY }}>Quick Links</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {["School Calendar", "Library Resources", "Lunch Menu", "Student Handbook"].map((link) => (
                    <div
                      key={link}
                      style={{
                        padding: "12px 16px", background: "#F8FAFC", borderRadius: 8,
                        border: "1px solid #E2E8F0", fontSize: 13, fontWeight: 500,
                        color: NAVY, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E2E8F0"; }}
                    >
                      {link}
                      <ChevronRight size={14} color="#94a3b8" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: School Info sidebar */}
            <div>
              <div style={{ background: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <h2 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 700, color: NAVY }}>School Information</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {schoolInfo.map((item) => (
                    <div key={item.label} style={{ borderBottom: "1px solid #F1F5F9", paddingBottom: 12 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: NAVY }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Announcements */}
              <div style={{ background: `linear-gradient(135deg, ${NAVY}, #112240)`, borderRadius: 12, padding: "20px", marginTop: 16, border: `1px solid rgba(179,139,77,0.2)` }}>
                <h2 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: GOLD, textTransform: "uppercase", letterSpacing: "0.08em" }}>Announcements</h2>
                <div style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.6 }}>
                  🎓 5th Grade Graduation Ceremony: June 30th, Main Gymnasium
                </div>
                <div style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.6, marginTop: 8 }}>
                  📅 Last Day of School: July 1st, 2026
                </div>
                <div style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.6, marginTop: 8 }}>
                  🌊 Waterpark Field Trip: June 24th — permission slips due
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "academics" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Courses */}
            <div style={{ background: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: NAVY, display: "flex", alignItems: "center", gap: 8 }}>
                <BookOpen size={18} color={GOLD} />
                My Courses
              </h2>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #E2E8F0" }}>
                      {["Period", "Course", "Teacher", "Current Grade", "Percent"].map((h) => (
                        <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(gradeData?.subjects ?? []).map((s, i) => {
                      const hasGrade = s.grade !== "—";
                      const gradeColors: Record<string, string> = {
                        "A+": "#22c55e", "A": "#22c55e", "A-": "#22c55e",
                        "B+": "#3b82f6", "B": "#3b82f6", "B-": "#3b82f6",
                        "C+": "#f59e0b", "C": "#f59e0b", "C-": "#f59e0b",
                        "D": "#f97316", "F": "#ef4444", "—": "#94a3b8",
                      };
                      const gradeColor = gradeColors[s.grade] ?? "#94a3b8";
                      return (
                        <tr key={i} style={{ borderBottom: "1px solid #F1F5F9" }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "#FAFBFF"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                        >
                          <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: GOLD }}>{i + 1}</td>
                          <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 600, color: NAVY }}>{s.subject}</td>
                          <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{SUBJECT_TEACHERS[s.subject] ?? "TBD"}</td>
                          <td style={{ padding: "14px 16px" }}>
                            <span style={{
                              padding: "3px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700,
                              background: hasGrade ? gradeColor + "20" : "#F1F5F9",
                              color: gradeColor,
                            }}>
                              {s.grade}
                            </span>
                          </td>
                          <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>
                            {s.percent ? `${s.percent}%` : "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {(!gradeData || gradeData.subjects.every(s => s.grade === "—")) && (
                <div style={{ marginTop: 16, padding: "12px 16px", background: "#F8FAFC", borderRadius: 8, fontSize: 12, color: "#94a3b8", textAlign: "center" }}>
                  Grades will be posted by your teacher. Check back soon.
                </div>
              )}
            </div>

            {/* Attendance + GPA row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <h2 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: NAVY }}>Attendance</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
                  {[
                    { label: "Days Present", value: gradeData?.attendance.present ?? "—", color: "#22c55e" },
                    { label: "Days Absent", value: gradeData?.attendance.absent ?? "—", color: "#ef4444" },
                    { label: "Days Late", value: gradeData?.attendance.late ?? "—", color: "#f59e0b" },
                  ].map((stat) => (
                    <div key={stat.label} style={{ background: "#F8FAFC", borderRadius: 8, padding: "14px", textAlign: "center" }}>
                      <div style={{ fontSize: 24, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                      <div style={{ fontSize: 11, color: "#64748b", marginTop: 4, fontWeight: 500 }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <h2 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: NAVY }}>Academic Summary</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    { label: "Overall GPA", value: gradeData?.gpa ?? "—" },
                    { label: "Term", value: gradeData?.term ?? "2025–2026" },
                    { label: "Courses", value: gradeData?.subjects.length ?? 5 },
                  ].map((item) => (
                    <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #F1F5F9", paddingBottom: 12 }}>
                      <span style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>{item.label}</span>
                      <span style={{ fontSize: item.label === "Overall GPA" ? 20 : 14, fontWeight: 800, color: NAVY }}>{String(item.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "settings" && (
          <div style={{ maxWidth: 560 }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: NAVY, marginBottom: 8 }}>Settings</h1>
            <p style={{ color: "#64748B", fontSize: 14, marginBottom: 32 }}>Manage your account preferences.</p>

            <div style={{ background: "#fff", borderRadius: 12, padding: "24px 28px", marginBottom: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Account</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, color: "#64748B" }}>Name</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: NAVY }}>{user?.name}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, color: "#64748B" }}>Email</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: NAVY }}>{user?.email}</span>
                </div>
              </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 12, padding: "24px 28px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Security</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Password</div>
                  <div style={{ fontSize: 13, color: "#64748B" }}>Update your login password</div>
                </div>
                <button
                  onClick={() => setShowChangePwd(true)}
                  style={{
                    padding: "9px 20px", background: NAVY, color: GOLD,
                    border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700,
                    cursor: "pointer", fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {showChangePwd && user?.email && (
        <ChangePasswordModal
          email={user.email}
          role="student"
          onClose={() => setShowChangePwd(false)}
        />
      )}
    </div>
  );
}
