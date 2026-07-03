import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../lib/auth-context";
import { checkPassword, setPassword as savePassword } from "../lib/passwords";
import { studentExists, registerStudent, getStudent } from "../lib/student-store";
import { ensureStudentGrades } from "../lib/grades-store";
import { parentExists, registerParent, getParent } from "../lib/parent-store";

type Role = "staff" | "student" | "parent";
type Mode = "login" | "register";

const GRADES = ["Kindergarten", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5"];

const roleConfig: Record<Role, { label: string; subtitle: string }> = {
  staff:   { label: "Staff",   subtitle: "Admin & Staff Portal" },
  student: { label: "Student", subtitle: "Student Portal" },
  parent:  { label: "Parent",  subtitle: "Parent Portal" },
};

const demoAccounts: Record<Role, { email: string; password: string; name: string; title: string }> = {
  staff:   { email: "chubert.resp@gmail.com",       password: "Staff123",    name: "Dr. Chris Hubert", title: "Superintendent" },
  student: { email: "student@steeleheights.edu",    password: "student123",  name: "Yazan",            title: "Grade 3" },
  parent:  { email: "parent@steeleheights.edu",     password: "parent123",   name: "Guardian",         title: "Parent" },
};

const staffAccounts: { email: string; name: string; title: string }[] = [
  { email: "chubert.resp@gmail.com",       name: "Dr. Chris Hubert",    title: "Superintendent" },
  { email: "mjohnson.resp@gmail.com",      name: "Mr. Johnson",         title: "Principal" },
  { email: "solomon11021011@gmail.com",    name: "Mr. Solomon",         title: "Vice Principal" },
  { email: "jdoe.resp@gmail.com",          name: "Mr. John Doe",        title: "Board Member & Community Manager" },
  { email: "ljackson.resp@gmail.com",      name: "Dr. Leon Jackson",    title: "Board Member" },
  { email: "msmith.resp@gmail.com",        name: "Mr. Smith",           title: "Board Member" },
  { email: "mchris.resp@gmail.com",        name: "Mr. Chris",           title: "Board Member" },
  { email: "julianromero.resp@gmail.com",  name: "Mr. Romero",          title: "Board Member" },
  { email: "dmontgomery.resp@gmail.com",   name: "Mr. Montgomery",      title: "Receptionist" },
  { email: "manthony.resp@gmail.com",      name: "Mr. Anthony",         title: "English Teacher" },
  { email: "mcurry.resp@gmail.com",        name: "Mr. Curry",           title: "Social Studies Teacher" },
  { email: "adamsonblox@gmail.com",        name: "Mr. Adam",            title: "Science Teacher" },
  { email: "angelxz508@gmail.com",         name: "Ms. Angel",           title: "Art Teacher" },
  { email: "mjohnes.resp@gmail.com",       name: "Mr. Johnes",          title: "Coach" },
  { email: "mswain.resp@gmail.com",        name: "Mr. Swain",           title: "Coach" },
  { email: "mwoody.resp@gmail.com",        name: "Mr. Woody",           title: "School Counselor" },
  { email: "simmonsdarren35@gmail.com",    name: "Mr. Darren",          title: "Security" },
  { email: "dykesrobert408@gmail.com",     name: "Mr. Robert",          title: "SRO (Security)" },
  { email: "buckleyt496@icloud.com",       name: "Mr. Buckley",         title: "SRO (Security)" },
];

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "13px 16px",
  border: "1px solid #E2E8F0", borderRadius: 8,
  fontSize: 14, color: "#0A192F", outline: "none",
  boxSizing: "border-box", fontFamily: "'Inter', sans-serif",
  transition: "border-color 0.2s", background: "#fff",
};

const labelStyle: React.CSSProperties = {
  fontSize: 12, fontWeight: 700, color: "#0A192F",
  letterSpacing: "0.08em", display: "block",
  marginBottom: 8, textTransform: "uppercase",
};

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();

  const params = new URLSearchParams(window.location.search);
  const initialRole = (params.get("role") as Role) || "student";

  const [role, setRole] = useState<Role>(initialRole);
  const [mode, setMode] = useState<Mode>("login");

  // Login fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Register fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regGrade, setRegGrade] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function switchRole(r: Role) {
    setRole(r);
    setMode("login");
    setError("");
  }

  function switchMode(m: Mode) {
    setMode(m);
    setError("");
  }

  // ── LOGIN ──────────────────────────────────────────────
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (!email.trim() || !password.trim()) {
        setError("Please enter your email and password.");
        setLoading(false);
        return;
      }

      if (role === "staff") {
        const staffMember = staffAccounts.find(s => s.email.toLowerCase() === email.trim().toLowerCase());
        if (!staffMember) { setError("No staff account found with that email."); setLoading(false); return; }
        if (!checkPassword(staffMember.email, "staff", password)) { setError("Incorrect password."); setLoading(false); return; }
        login({ name: staffMember.name, email: staffMember.email, role: "staff", title: staffMember.title });
        setLocation("/portal/staff");

      } else if (role === "student") {
        const emailLower = email.trim().toLowerCase();
        // Check registered students first
        const registered = getStudent(emailLower);
        if (registered) {
          if (!checkPassword(emailLower, "student", password)) { setError("Incorrect password."); setLoading(false); return; }
          login({ name: registered.name, email: registered.email, role: "student", title: registered.grade });
          setLocation("/portal/student");
        } else {
          // Fall back to demo account
          if (!checkPassword(email.trim(), "student", password)) { setError("Incorrect password. If you're new, please register below."); setLoading(false); return; }
          const demo = demoAccounts.student;
          const name = email.trim() === demo.email ? demo.name : email.trim().split("@")[0].split(".").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
          login({ name, email: email.trim(), role: "student", title: demo.title });
          setLocation("/portal/student");
        }

      } else {
        // Parent — check registered parents first, then fall back to demo
        const emailLower = email.trim().toLowerCase();
        const registeredParent = getParent(emailLower);
        if (registeredParent) {
          if (!checkPassword(emailLower, "parent", password)) { setError("Incorrect password."); setLoading(false); return; }
          login({ name: registeredParent.name, email: registeredParent.email, role: "parent", title: "Parent" });
          setLocation("/portal/parent");
        } else {
          if (!checkPassword(email.trim(), "parent", password)) { setError("Incorrect password. If you're new, please create an account."); setLoading(false); return; }
          const demo = demoAccounts.parent;
          const name = email.trim() === demo.email ? demo.name : email.trim().split("@")[0].split(".").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
          login({ name, email: email.trim(), role: "parent", title: "Parent" });
          setLocation("/portal/parent");
        }
      }
      setLoading(false);
    }, 800);
  };

  // ── REGISTER ──────────────────────────────────────────
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!regName.trim()) { setError("Full name is required."); return; }
    if (!regEmail.trim()) { setError("Email is required."); return; }
    if (role === "student" && !regGrade) { setError("Please select your grade."); return; }
    if (regPassword.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (regPassword !== regConfirm) { setError("Passwords don't match."); return; }

    const isStaffEmail = staffAccounts.some(s => s.email.toLowerCase() === regEmail.trim().toLowerCase());
    if (isStaffEmail) { setError("This email is registered as a staff account."); return; }

    if (role === "student") {
      if (studentExists(regEmail.trim())) { setError("An account with this email already exists. Please sign in."); return; }
      setLoading(true);
      setTimeout(() => {
        const emailNorm = regEmail.trim().toLowerCase();
        registerStudent({ email: emailNorm, name: regName.trim(), grade: regGrade, registeredAt: new Date().toISOString() });
        savePassword(emailNorm, regPassword);
        ensureStudentGrades(emailNorm);
        login({ name: regName.trim(), email: emailNorm, role: "student", title: regGrade });
        setLocation("/portal/student");
        setLoading(false);
      }, 800);
    } else if (role === "parent") {
      if (parentExists(regEmail.trim())) { setError("An account with this email already exists. Please sign in."); return; }
      setLoading(true);
      setTimeout(() => {
        const emailNorm = regEmail.trim().toLowerCase();
        registerParent({ email: emailNorm, name: regName.trim(), registeredAt: new Date().toISOString(), linkedChildren: [] });
        savePassword(emailNorm, regPassword);
        login({ name: regName.trim(), email: emailNorm, role: "parent", title: "Parent" });
        setLocation("/portal/parent");
        setLoading(false);
      }, 800);
    }
  };

  const isRegisterMode = mode === "register" && (role === "student" || role === "parent");

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0A192F 0%, #0D2240 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Inter', sans-serif", padding: 24, position: "relative",
    }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 30% 50%, rgba(179,139,77,0.08) 0%, transparent 50%)", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <img src="/steele-logo.webp" alt="Logo" style={{ width: 48, height: 48, objectFit: "contain" }} />
            <div style={{ textAlign: "left" }}>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 15, letterSpacing: "0.08em" }}>STEELE HEIGHTS</div>
              <div style={{ color: "#B38B4D", fontSize: 10, fontWeight: 600, letterSpacing: "0.15em" }}>ELEMENTARY SCHOOL</div>
            </div>
          </a>
        </div>

        <div style={{ background: "#fff", borderRadius: 16, padding: 40, boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }}>

          {/* Role Tabs */}
          <div style={{ display: "flex", marginBottom: 32, borderRadius: 10, overflow: "hidden", border: "1px solid #E2E8F0" }}>
            {(["staff", "student", "parent"] as Role[]).map((r) => (
              <button key={r} onClick={() => switchRole(r)} style={{
                flex: 1, padding: "10px 0",
                background: role === r ? "#0A192F" : "#fff",
                color: role === r ? "#B38B4D" : "#64748B",
                border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer",
                letterSpacing: "0.05em", transition: "all 0.2s",
                borderRight: r !== "parent" ? "1px solid #E2E8F0" : "none",
              }}>
                {roleConfig[r].label}
              </button>
            ))}
          </div>

          {/* Header */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, color: "#B38B4D", fontWeight: 700, letterSpacing: "0.15em", marginBottom: 6 }}>
              {roleConfig[role].subtitle.toUpperCase()}
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: "#0A192F", letterSpacing: "-0.02em", margin: 0 }}>
              {isRegisterMode ? "Create your account" : "Sign in to your portal"}
            </h2>
          </div>

          {/* ── LOGIN FORM ── */}
          {!isRegisterMode && (
            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <label style={labelStyle}>Email Address</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email" style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "#B38B4D")}
                  onBlur={e => (e.target.style.borderColor = "#E2E8F0")} />
              </div>
              <div>
                <label style={labelStyle}>Password</label>
                <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password" style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "#B38B4D")}
                  onBlur={e => (e.target.style.borderColor = "#E2E8F0")} />
              </div>

              {error && <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 14px", color: "#DC2626", fontSize: 13 }}>{error}</div>}

              <button type="submit" disabled={loading} style={{
                padding: "14px", background: loading ? "#64748B" : "#0A192F",
                color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 14,
                fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
                letterSpacing: "0.08em", marginTop: 4, transition: "all 0.2s",
              }}>
                {loading ? "Signing in..." : `Sign In as ${roleConfig[role].label}`}
              </button>

              {/* Register link — students and parents */}
              {(role === "student" || role === "parent") && (
                <div style={{ textAlign: "center", marginTop: 4 }}>
                  <span style={{ fontSize: 13, color: "#64748B" }}>{role === "student" ? "New student?" : "New parent?"} </span>
                  <button type="button" onClick={() => switchMode("register")} style={{
                    background: "none", border: "none", color: "#B38B4D",
                    fontSize: 13, fontWeight: 700, cursor: "pointer", padding: 0,
                  }}>
                    Create an account
                  </button>
                </div>
              )}

              {/* Demo hint — student/parent only */}
              {role !== "staff" && (
                <div style={{ padding: "12px 16px", background: "#F8FAFC", borderRadius: 8, border: "1px solid #E2E8F0" }}>
                  <div style={{ fontSize: 11, color: "#94A3B8", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 4 }}>DEMO CREDENTIALS</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>Email: <span style={{ color: "#0A192F", fontWeight: 600 }}>{demoAccounts[role].email}</span></div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>Password: <span style={{ color: "#0A192F", fontWeight: 600 }}>{demoAccounts[role].password}</span></div>
                </div>
              )}
            </form>
          )}

          {/* ── REGISTER FORM ── */}
          {isRegisterMode && (
            <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input type="text" required value={regName} onChange={e => setRegName(e.target.value)}
                  placeholder="e.g. Alex Johnson" style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "#B38B4D")}
                  onBlur={e => (e.target.style.borderColor = "#E2E8F0")} />
              </div>
              <div>
                <label style={labelStyle}>Email Address</label>
                <input type="email" required value={regEmail} onChange={e => setRegEmail(e.target.value)}
                  placeholder="Enter your email" style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "#B38B4D")}
                  onBlur={e => (e.target.style.borderColor = "#E2E8F0")} />
              </div>
              {role === "student" && (
                <div>
                  <label style={labelStyle}>Grade</label>
                  <select required value={regGrade} onChange={e => setRegGrade(e.target.value)}
                    style={{ ...inputStyle, color: regGrade ? "#0A192F" : "#94A3B8", appearance: "none" }}
                    onFocus={e => (e.target.style.borderColor = "#B38B4D")}
                    onBlur={e => (e.target.style.borderColor = "#E2E8F0")}>
                    <option value="">Select your grade...</option>
                    {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label style={labelStyle}>Password</label>
                <input type="password" required value={regPassword} onChange={e => setRegPassword(e.target.value)}
                  placeholder="At least 6 characters" style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "#B38B4D")}
                  onBlur={e => (e.target.style.borderColor = "#E2E8F0")} />
              </div>
              <div>
                <label style={labelStyle}>Confirm Password</label>
                <input type="password" required value={regConfirm} onChange={e => setRegConfirm(e.target.value)}
                  placeholder="Repeat password" style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "#B38B4D")}
                  onBlur={e => (e.target.style.borderColor = "#E2E8F0")} />
              </div>

              {error && <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 14px", color: "#DC2626", fontSize: 13 }}>{error}</div>}

              <button type="submit" disabled={loading} style={{
                padding: "14px", background: loading ? "#64748B" : "#0A192F",
                color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 14,
                fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
                letterSpacing: "0.08em", marginTop: 4, transition: "all 0.2s",
              }}>
                {loading ? "Creating account..." : "Create Account"}
              </button>

              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: 13, color: "#64748B" }}>Already have an account? </span>
                <button type="button" onClick={() => switchMode("login")} style={{
                  background: "none", border: "none", color: "#B38B4D",
                  fontSize: 13, fontWeight: 700, cursor: "pointer", padding: 0,
                }}>
                  Sign in
                </button>
              </div>
            </form>
          )}

          <div style={{ textAlign: "center", marginTop: 20 }}>
            <a href="/" style={{ color: "#94A3B8", fontSize: 13, textDecoration: "none" }}>← Back to public site</a>
          </div>
        </div>
      </div>
    </div>
  );
}
