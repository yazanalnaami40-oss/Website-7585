import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../lib/auth-context";
import ChangePasswordModal from "../components/ChangePasswordModal";
import { LogOut, GraduationCap, Plus, X, ChevronRight, BookOpen, Calendar, Users, ArrowLeft } from "lucide-react";
import { getLinkedChildren, linkChildToParent, unlinkChildFromParent } from "../lib/parent-store";
import { getStudent, type StudentAccount } from "../lib/student-store";
import { getStudentGrades, type StudentGrades } from "../lib/grades-store";

const NAVY = "#0A192F";
const GOLD = "#B38B4D";

type Tab = "children" | "settings";

const subjectTeachers: Record<string, string> = {
  "English Language Arts": "Mr. Anthony",
  "Mathematics": "Mr. Curry",
  "Science": "Mr. Adam",
  "Social Studies": "Mr. Curry",
  "Physical Education": "Mr. Johnes",
};

const gradeColors: Record<string, string> = {
  "A+": "#16a34a", "A": "#16a34a", "A-": "#22c55e",
  "B+": "#2563eb", "B": "#2563eb", "B-": "#3b82f6",
  "C+": "#d97706", "C": "#d97706", "C-": "#f59e0b",
  "D": "#ea580c", "F": "#dc2626", "—": "#94a3b8",
};

export default function ParentPortal() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [tab, setTab] = useState<Tab>("children");
  const [linkedEmails, setLinkedEmails] = useState<string[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showChangePwd, setShowChangePwd] = useState(false);
  const [addEmail, setAddEmail] = useState("");
  const [addError, setAddError] = useState("");
  const [selectedChildEmail, setSelectedChildEmail] = useState<string | null>(null);
  const [childData, setChildData] = useState<{ account: StudentAccount; grades: StudentGrades } | null>(null);

  // Load linked children on mount
  useEffect(() => {
    if (user?.email) {
      setLinkedEmails(getLinkedChildren(user.email));
    }
  }, [user?.email]);

  // Load selected child data
  useEffect(() => {
    if (selectedChildEmail) {
      const account = getStudent(selectedChildEmail);
      const grades = getStudentGrades(selectedChildEmail);
      if (account) setChildData({ account, grades });
    } else {
      setChildData(null);
    }
  }, [selectedChildEmail]);

  function handleLogout() { logout(); setLocation("/"); }

  function handleLinkChild() {
    const emailNorm = addEmail.trim().toLowerCase();
    if (!emailNorm) { setAddError("Please enter your child's email."); return; }
    const student = getStudent(emailNorm);
    if (!student) { setAddError("No student account found with that email. Make sure your child has registered first."); return; }
    if (linkedEmails.includes(emailNorm)) { setAddError("This child is already linked to your account."); return; }
    if (user?.email) {
      linkChildToParent(user.email, emailNorm);
      setLinkedEmails(getLinkedChildren(user.email));
    }
    setAddEmail("");
    setAddError("");
    setShowAddModal(false);
  }

  function handleUnlink(childEmail: string) {
    if (user?.email) {
      unlinkChildFromParent(user.email, childEmail);
      setLinkedEmails(getLinkedChildren(user.email));
      if (selectedChildEmail === childEmail) setSelectedChildEmail(null);
    }
  }

  const totalDays = childData ? childData.grades.attendance.present + childData.grades.attendance.absent + childData.grades.attendance.late : 0;

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4F8", fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      {/* Top Nav */}
      <header style={{ background: NAVY, borderBottom: `2px solid ${GOLD}`, position: "sticky", top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src="/steele-logo.webp" alt="Steele Heights" style={{ width: 40, height: 40, objectFit: "contain" }} />
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 14, letterSpacing: "0.08em" }}>STEELE HEIGHTS</div>
              <div style={{ color: GOLD, fontSize: 10, fontWeight: 700, letterSpacing: "0.2em" }}>PARENT PORTAL</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 4 }}>
            {(["children", "settings"] as Tab[]).map((t) => (
              <button key={t} onClick={() => { setTab(t); setSelectedChildEmail(null); }}
                style={{
                  padding: "8px 20px", fontSize: 13, fontWeight: 600,
                  background: tab === t ? GOLD : "transparent",
                  color: tab === t ? NAVY : "#CBD5E1",
                  border: "none", borderRadius: 6, cursor: "pointer",
                  textTransform: "uppercase", transition: "all 0.2s",
                }}>
                {t === "children" ? "My Children" : "Settings"}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{user?.name || "Parent"}</div>
              <div style={{ color: "#94a3b8", fontSize: 11 }}>Parent Account</div>
            </div>
            <button onClick={handleLogout}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", fontSize: 12, fontWeight: 600, color: "#ef4444", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 6, background: "transparent", cursor: "pointer" }}>
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>

        {/* ── MY CHILDREN TAB ── */}
        {tab === "children" && !selectedChildEmail && (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
              <div>
                <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: NAVY }}>My Children</h1>
                <p style={{ margin: "4px 0 0", fontSize: 13, color: "#64748b" }}>
                  {linkedEmails.length === 0
                    ? "Link your child's student account to view their progress."
                    : `${linkedEmails.length} child${linkedEmails.length > 1 ? "ren" : ""} linked to your account`}
                </p>
              </div>
              <button onClick={() => setShowAddModal(true)}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 22px", fontSize: 13, fontWeight: 700, background: GOLD, color: NAVY, border: "none", borderRadius: 8, cursor: "pointer" }}>
                <Plus size={16} /> Add Child
              </button>
            </div>

            {/* Empty state */}
            {linkedEmails.length === 0 && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "72px 32px", textAlign: "center", border: "2px dashed #E2E8F0" }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: `${GOLD}20`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <GraduationCap size={36} color={GOLD} />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: NAVY }}>No children linked yet</h3>
                <p style={{ margin: "0 0 28px", fontSize: 14, color: "#64748b", maxWidth: 400, margin: "0 auto 28px" }}>
                  Enter your child's registered email address to link their account. Your child must register first on the Student portal.
                </p>
                <button onClick={() => setShowAddModal(true)}
                  style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 28px", fontSize: 14, fontWeight: 700, background: NAVY, color: GOLD, border: `2px solid ${GOLD}`, borderRadius: 8, cursor: "pointer" }}>
                  <Plus size={16} /> Link Your First Child
                </button>
              </div>
            )}

            {/* Children cards */}
            {linkedEmails.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
                {linkedEmails.map((email) => {
                  const student = getStudent(email);
                  if (!student) return null;
                  const grades = getStudentGrades(email);
                  return (
                    <div key={email} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E2E8F0", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", transition: "box-shadow 0.2s, transform 0.2s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                      {/* Card header */}
                      <div style={{ background: NAVY, padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                          <div style={{ width: 48, height: 48, borderRadius: "50%", background: GOLD, color: NAVY, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 900 }}>
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>{student.name}</div>
                            <div style={{ color: GOLD, fontSize: 12, fontWeight: 600 }}>{student.grade}</div>
                          </div>
                        </div>
                        <button onClick={() => handleUnlink(email)} title="Unlink child"
                          style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 6, cursor: "pointer", color: "#94a3b8", padding: "6px", display: "flex", alignItems: "center" }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = "#ef4444"; e.currentTarget.style.background = "rgba(239,68,68,0.15)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}>
                          <X size={14} />
                        </button>
                      </div>

                      {/* Quick stats */}
                      <div style={{ padding: "18px 24px", borderBottom: "1px solid #F1F5F9" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
                          {[
                            { label: "GPA", value: grades.gpa, color: "#16a34a" },
                            { label: "Present", value: grades.attendance.present, color: "#2563eb" },
                            { label: "Absent", value: grades.attendance.absent, color: "#dc2626" },
                          ].map(({ label, value, color }) => (
                            <div key={label} style={{ textAlign: "center", background: "#F8FAFC", borderRadius: 8, padding: "10px 6px" }}>
                              <div style={{ fontSize: 18, fontWeight: 900, color }}>{value}</div>
                              <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* View details button */}
                      <button onClick={() => setSelectedChildEmail(email)}
                        style={{ width: "100%", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, color: NAVY, transition: "background 0.15s" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#F8FAFC"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}>
                        <span>View Full Report</span>
                        <ChevronRight size={16} color={GOLD} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* ── CHILD DETAIL VIEW ── */}
        {tab === "children" && selectedChildEmail && childData && (
          <div>
            {/* Back + header */}
            <div style={{ marginBottom: 28 }}>
              <button onClick={() => setSelectedChildEmail(null)}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 13, fontWeight: 600, marginBottom: 16, padding: 0 }}>
                <ArrowLeft size={16} /> Back to My Children
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: NAVY, color: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900 }}>
                  {childData.account.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900, color: NAVY }}>{childData.account.name}</h1>
                  <div style={{ color: "#64748b", fontSize: 14 }}>{childData.account.grade} · {childData.account.email}</div>
                </div>
                <div style={{ marginLeft: "auto", background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, padding: "12px 24px", textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>GPA</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: NAVY }}>{childData.grades.gpa}</div>
                  <div style={{ fontSize: 10, color: "#94a3b8" }}>{childData.grades.term}</div>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {/* Attendance card */}
              <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E2E8F0", overflow: "hidden" }}>
                <div style={{ padding: "16px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center", gap: 10 }}>
                  <Calendar size={18} color={GOLD} />
                  <div style={{ fontWeight: 800, fontSize: 15, color: NAVY }}>Attendance</div>
                  <div style={{ marginLeft: "auto", fontSize: 12, color: "#94a3b8" }}>{totalDays} days recorded</div>
                </div>
                <div style={{ padding: "24px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                    {[
                      { label: "Days Present", value: childData.grades.attendance.present, color: "#16a34a", bg: "#f0fdf4" },
                      { label: "Days Absent", value: childData.grades.attendance.absent, color: "#dc2626", bg: "#fef2f2" },
                      { label: "Days Late", value: childData.grades.attendance.late, color: "#d97706", bg: "#fffbeb" },
                    ].map(({ label, value, color, bg }) => (
                      <div key={label} style={{ background: bg, borderRadius: 10, padding: "16px 12px", textAlign: "center" }}>
                        <div style={{ fontSize: 32, fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
                        <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600, marginTop: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                      </div>
                    ))}
                  </div>
                  {totalDays > 0 && (
                    <div style={{ marginTop: 20, background: "#F8FAFC", borderRadius: 8, padding: "12px 16px" }}>
                      <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Attendance rate</div>
                      <div style={{ height: 8, background: "#E2E8F0", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${Math.round((childData.grades.attendance.present / totalDays) * 100)}%`, background: "#16a34a", borderRadius: 4, transition: "width 0.5s" }} />
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: NAVY, marginTop: 4 }}>
                        {Math.round((childData.grades.attendance.present / totalDays) * 100)}%
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Teachers card */}
              <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E2E8F0", overflow: "hidden" }}>
                <div style={{ padding: "16px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center", gap: 10 }}>
                  <Users size={18} color={GOLD} />
                  <div style={{ fontWeight: 800, fontSize: 15, color: NAVY }}>Teachers</div>
                </div>
                <div style={{ padding: "12px 0" }}>
                  {childData.grades.subjects.map((s) => (
                    <div key={s.subject} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px", borderBottom: "1px solid #F8FAFC" }}>
                      <div style={{ fontSize: 13, color: "#64748b" }}>{s.subject}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: NAVY }}>{subjectTeachers[s.subject] || "TBA"}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grades card */}
            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E2E8F0", overflow: "hidden", marginTop: 24 }}>
              <div style={{ padding: "16px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center", gap: 10 }}>
                <BookOpen size={18} color={GOLD} />
                <div style={{ fontWeight: 800, fontSize: 15, color: NAVY }}>Academic Grades — {childData.grades.term}</div>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F8FAFC" }}>
                    {["Subject", "Teacher", "Grade", "Percent", "Comment"].map(h => (
                      <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {childData.grades.subjects.map((s, i) => (
                    <tr key={s.subject} style={{ borderTop: "1px solid #F1F5F9", background: i % 2 === 0 ? "#fff" : "#FAFBFC" }}>
                      <td style={{ padding: "14px 24px", fontSize: 13, fontWeight: 600, color: NAVY }}>{s.subject}</td>
                      <td style={{ padding: "14px 24px", fontSize: 13, color: "#64748b" }}>{subjectTeachers[s.subject] || "TBA"}</td>
                      <td style={{ padding: "14px 24px" }}>
                        <span style={{
                          display: "inline-block", padding: "4px 14px", borderRadius: 20,
                          fontSize: 13, fontWeight: 800,
                          background: `${gradeColors[s.grade] || "#94a3b8"}18`,
                          color: gradeColors[s.grade] || "#94a3b8",
                        }}>
                          {s.grade}
                        </span>
                      </td>
                      <td style={{ padding: "14px 24px", fontSize: 13, color: "#64748b" }}>
                        {s.percent ? `${s.percent}%` : "—"}
                      </td>
                      <td style={{ padding: "14px 24px", fontSize: 13, color: "#94a3b8", fontStyle: s.comment ? "normal" : "italic" }}>
                        {s.comment || "No comment"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── SETTINGS TAB ── */}
        {tab === "settings" && (
          <div style={{ maxWidth: 560 }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: NAVY, marginBottom: 8 }}>Settings</h1>
            <p style={{ color: "#64748B", fontSize: 14, marginBottom: 32 }}>Manage your account preferences.</p>
            <div style={{ background: "#fff", borderRadius: 12, padding: "24px 28px", marginBottom: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Account</div>
              {[{ label: "Name", val: user?.name }, { label: "Email", val: user?.email }, { label: "Role", val: "Parent" }].map(({ label, val }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                  <span style={{ fontSize: 13, color: "#64748B" }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: NAVY }}>{val}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 12, padding: "24px 28px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Security</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Password</div>
                  <div style={{ fontSize: 13, color: "#64748B" }}>Update your login password</div>
                </div>
                <button onClick={() => setShowChangePwd(true)}
                  style={{ padding: "9px 20px", background: NAVY, color: GOLD, border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                  Change Password
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Change Password Modal */}
      {showChangePwd && user?.email && (
        <ChangePasswordModal email={user.email} role="parent" onClose={() => setShowChangePwd(false)} />
      )}

      {/* Add Child Modal */}
      {showAddModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 24 }}
          onClick={(e) => { if (e.target === e.currentTarget) { setShowAddModal(false); setAddError(""); setAddEmail(""); } }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: "36px", width: "100%", maxWidth: 440, boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: NAVY }}>Link a Child</h2>
              <button onClick={() => { setShowAddModal(false); setAddError(""); setAddEmail(""); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8" }}>
                <X size={20} />
              </button>
            </div>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 24 }}>
              Enter your child's registered email address. They must have already created a student account.
            </p>

            <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
              Child's Student Email *
            </label>
            <input type="email" value={addEmail} onChange={(e) => setAddEmail(e.target.value)}
              placeholder="e.g. child@email.com"
              onKeyDown={(e) => { if (e.key === "Enter") handleLinkChild(); }}
              style={{ width: "100%", padding: "12px 14px", fontSize: 14, border: "1.5px solid #E2E8F0", borderRadius: 8, outline: "none", color: NAVY, boxSizing: "border-box", marginBottom: 16 }}
              onFocus={(e) => { e.target.style.borderColor = GOLD; }}
              onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }} />

            {addError && (
              <div style={{ padding: "10px 14px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, fontSize: 13, color: "#dc2626", marginBottom: 16 }}>
                {addError}
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setShowAddModal(false); setAddError(""); setAddEmail(""); }}
                style={{ flex: 1, padding: "11px", fontSize: 13, fontWeight: 600, background: "#F8FAFC", color: "#64748b", border: "1px solid #E2E8F0", borderRadius: 8, cursor: "pointer" }}>
                Cancel
              </button>
              <button onClick={handleLinkChild}
                style={{ flex: 2, padding: "11px", fontSize: 13, fontWeight: 700, background: NAVY, color: GOLD, border: `2px solid ${GOLD}`, borderRadius: 8, cursor: "pointer" }}>
                Link Child
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
