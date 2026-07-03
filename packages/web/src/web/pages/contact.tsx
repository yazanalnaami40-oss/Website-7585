import { useState } from "react";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";
import { addMessage } from "../lib/messages-store";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      return;
    }
    // Save message to store
    addMessage({
      from: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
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
            REACH OUT
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", marginBottom: 16 }}>
            Contact Us
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 480, lineHeight: 1.7 }}>
            We'd love to hear from you. Our team is here to answer your questions and welcome your family.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#F1F5F9", flex: 1 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 560px", gap: 48, alignItems: "start" }} className="contact-grid">
          {/* Left: Info */}
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0A192F", marginBottom: 32, letterSpacing: "-0.01em" }}>School Information</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 40 }}>
              {[
                { label: "LOCATION", value: "Redfield Elementary School RP\non Roblox" },
                { label: "EMAIL", value: "steeleheights.resp@gmail.com" },
                { label: "SCHOOL HOURS", value: "Mon–Fri · 7:45 AM – 3:15 PM\nOffice: 7:30 AM – 4:00 PM" },
              ].map((info, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", padding: "20px 24px" }}>
                  <div style={{ color: "#B38B4D", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 8 }}>{info.label}</div>
                  <div style={{ color: "#0A192F", fontSize: 14, fontWeight: 500, lineHeight: 1.6, whiteSpace: "pre-line" }}>{info.value}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#0A192F", borderRadius: 16, padding: 28 }}>
              <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Emergency Contact</div>
              <p style={{ color: "#94A3B8", fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                For urgent matters during school hours, please call our main office directly. For after-hours emergencies, contact school district security.
              </p>
              <div style={{ color: "#B38B4D", fontSize: 14, fontWeight: 600 }}>steeleheights.resp@gmail.com</div>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", padding: 40 }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✉️</div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: "#0A192F", marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ color: "#64748B", fontSize: 15, lineHeight: 1.7 }}>
                  Thanks for reaching out. We'll get back to you within 1–2 business days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: 24, padding: "12px 28px", background: "#0A192F", color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: "#0A192F", marginBottom: 28 }}>Send us a Message</h3>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Full Name *</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Email Address *</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Phone (Optional)</label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                        placeholder="(555) 000-0000"
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Subject *</label>
                      <input
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" }}
                        placeholder="Subject"
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Message *</label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      style={{ width: "100%", padding: "12px 16px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif", resize: "vertical" }}
                      placeholder="Write your message here..."
                    />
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
                    }}
                  >
                    Send Message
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
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
