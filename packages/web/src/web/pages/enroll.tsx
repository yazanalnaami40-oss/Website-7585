import { useState } from "react";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";
import { addMessage } from "../lib/messages-store";

const grades = [
  "Pre-Kindergarten",
  "Kindergarten",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
];

const benefits = [
  "Small class sizes with a 14:1 student-teacher ratio",
  "Dedicated faculty across all grade levels",
  "STEM, arts, and enrichment programs",
  "A welcoming, inclusive community",
];

export default function EnrollPage() {
  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    grade: "",
    dob: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save enrollment inquiry to messages
    const enrollmentText = `Student Name: ${form.studentName}\nGrade: ${form.grade}\nDate of Birth: ${form.dob}\nParent Name: ${form.parentName}\nPhone: ${form.phone}\nAddress: ${form.address}\n\nAdditional Info: ${form.additionalInfo || "None"}`;
    addMessage({
      from: form.parentName,
      email: form.email,
      subject: "School Enrollment Inquiry",
      message: enrollmentText,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
    });
    setSubmitted(true);
  };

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
            ADMISSIONS
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", marginBottom: 16 }}>
            Enroll at Steele Heights
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 520, lineHeight: 1.7 }}>
            Begin your child's journey with us. Fill out the enrollment application below and our admissions team will be in touch.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#F1F5F9", flex: 1 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 540px", gap: 48, alignItems: "start" }} className="enroll-grid">
          {/* Left: why */}
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#0A192F", marginBottom: 24, letterSpacing: "-0.02em" }}>Why Steele Heights?</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
              {benefits.map((b, i) => (
                <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ width: 24, height: 24, background: "#0A192F", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    <span style={{ color: "#B38B4D", fontSize: 12, fontWeight: 800 }}>✓</span>
                  </div>
                  <p style={{ color: "#0A192F", fontSize: 15, fontWeight: 500, lineHeight: 1.6 }}>{b}</p>
                </div>
              ))}
            </div>

            <div style={{ background: "#0A192F", borderRadius: 16, padding: 32 }}>
              <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
                Already applied?
              </div>
              <p style={{ color: "#94A3B8", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
                Create an account and log in to the student portal to track your application status.
              </p>
              <button style={{
                padding: "12px 24px",
                background: "transparent",
                color: "#B38B4D",
                border: "1px solid #B38B4D",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}>
                Student Portal
              </button>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", padding: 40 }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🎓</div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: "#0A192F", marginBottom: 12 }}>Application Submitted!</h3>
                <p style={{ color: "#64748B", fontSize: 15, lineHeight: 1.7 }}>
                  Thank you for your interest in Steele Heights Elementary. Our admissions team will review your application and be in touch within 3–5 business days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: 24, padding: "12px 28px", background: "#0A192F", color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer" }}
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: "#0A192F", marginBottom: 28 }}>Enrollment Application</h3>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>
                      Student Name *
                    </label>
                    <input
                      required
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                      placeholder="Student's full name"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>
                      Parent / Guardian
                    </label>
                    <input
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                      placeholder="Parent or guardian name"
                    />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>
                        Phone
                      </label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                        placeholder="(555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>
                      Grade Applying For *
                    </label>
                    <select
                      required
                      value={form.grade}
                      onChange={(e) => setForm({ ...form, grade: e.target.value })}
                      style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: form.grade ? "#0A192F" : "#94A3B8", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif", background: "#fff" }}
                    >
                      <option value="">Select a grade</option>
                      {grades.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        value={form.dob}
                        onChange={(e) => setForm({ ...form, dob: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>
                        Address
                      </label>
                      <input
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                        placeholder="Street address"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    style={{
                      padding: "14px",
                      background: "#0A192F",
                      color: "#B38B4D",
                      border: "none",
                      borderRadius: 8,
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      letterSpacing: "0.08em",
                      marginTop: 8,
                    }}
                  >
                    Submit Application
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .enroll-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
