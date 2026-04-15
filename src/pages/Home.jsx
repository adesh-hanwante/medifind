import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#fff", color: "#0f172a" }}>

      {/* NAVBAR */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px", height: "64px",
        borderBottom: "1px solid #f1f5f9",
        background: "#fff", position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{
            width: "32px", height: "32px", background: "#2563eb",
            borderRadius: "8px", display: "flex", alignItems: "center",
            justifyContent: "center", color: "#fff", fontSize: "18px", fontWeight: "800"
          }}>+</div>
          <span style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a" }}>MediFind</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          {["Find Doctors", "Services", "Pricing", "About Us"].map((item, i) => (
            <a key={i} href="#" style={{
              fontSize: "14px", color: i === 0 ? "#2563eb" : "#64748b",
              textDecoration: "none", fontWeight: i === 0 ? "600" : "400",
              borderBottom: i === 0 ? "2px solid #2563eb" : "none",
              paddingBottom: "4px"
            }}>{item}</a>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button style={{
            background: "none", border: "none", fontSize: "14px",
            color: "#64748b", cursor: "pointer", fontWeight: "500"
          }}>Sign In</button>
          <button
            onClick={() => navigate("/emergency")}
            style={{
              background: "#dc2626", color: "#fff", border: "none",
              padding: "10px 20px", borderRadius: "8px",
              fontSize: "14px", fontWeight: "600", cursor: "pointer"
            }}>
            ✚ Emergency Support
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        background: "linear-gradient(180deg, #f0f4ff 0%, #f8fafc 100%)",
        padding: "80px 48px 100px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between", gap: "60px",
        minHeight: "560px"
      }}>
        {/* Left */}
        <div style={{ flex: 1, maxWidth: "480px" }}>
          <h1 style={{
            fontSize: "56px", fontWeight: "800", lineHeight: 1.1,
            color: "#0f172a", margin: "0 0 20px 0", letterSpacing: "-1px"
          }}>
            Find Trusted Healthcare Anywhere
          </h1>
          <p style={{
            fontSize: "16px", color: "#64748b", lineHeight: 1.7,
            margin: "0 0 36px 0", maxWidth: "400px"
          }}>
            Access a curated clinical network of top-rated doctors and clinics.
            Instant diagnostics, cost transparency, and emergency routing at your fingertips.
          </p>
          <div style={{ display: "flex", gap: "14px" }}>
            <button
              onClick={() => navigate("/symptoms")}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                background: "#2563eb", color: "#fff", border: "none",
                padding: "14px 28px", borderRadius: "8px",
                fontSize: "15px", fontWeight: "600", cursor: "pointer",
                boxShadow: "0 4px 14px rgba(37,99,235,0.35)"
              }}>
              🔍 Find Doctor
            </button>
            <button
              onClick={() => navigate("/emergency")}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                background: "#dc2626", color: "#fff", border: "none",
                padding: "14px 28px", borderRadius: "8px",
                fontSize: "15px", fontWeight: "600", cursor: "pointer",
                boxShadow: "0 4px 14px rgba(220,38,38,0.35)"
              }}>
              ✚ Emergency Help
            </button>
          </div>
        </div>

        {/* Right — Phone Mockup */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div style={{
            width: "280px", background: "#0f172a", borderRadius: "36px",
            padding: "12px", boxShadow: "0 32px 80px rgba(0,0,0,0.25)"
          }}>
            <div style={{
              background: "#fff", borderRadius: "26px",
              padding: "20px", minHeight: "480px"
            }}>
              {/* Phone Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <span style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>Nearby Clinics</span>
                <span style={{ fontSize: "18px", color: "#94a3b8" }}>⊞</span>
              </div>

              {/* Clinic Card 1 */}
              <div style={{
                border: "1px solid #f1f5f9", borderRadius: "14px",
                padding: "14px", marginBottom: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <div style={{
                    width: "36px", height: "36px", background: "#eff6ff",
                    borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center"
                  }}>🏥</div>
                  <span style={{
                    background: "#dcfce7", color: "#166534",
                    fontSize: "10px", fontWeight: "600", padding: "3px 8px", borderRadius: "20px"
                  }}>OPEN</span>
                </div>
                <p style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px 0" }}>
                  Orange City Hospital
                </p>
                <p style={{ fontSize: "11px", color: "#94a3b8", margin: 0 }}>⭐ 4.5 (120 reviews) · 1.2 km</p>
              </div>

              {/* Clinic Card 2 */}
              <div style={{
                border: "1px solid #f1f5f9", borderRadius: "14px",
                padding: "14px", marginBottom: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <div style={{
                    width: "36px", height: "36px", background: "#f0fdf4",
                    borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center"
                  }}>🩺</div>
                  <span style={{
                    background: "#fef3c7", color: "#92400e",
                    fontSize: "10px", fontWeight: "600", padding: "3px 8px", borderRadius: "20px"
                  }}>5 MIN WAIT</span>
                </div>
                <p style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px 0" }}>
                  Alexis Hospital
                </p>
                <p style={{ fontSize: "11px", color: "#94a3b8", margin: 0 }}>⭐ 4.7 (88 reviews) · 2.1 km</p>
              </div>

              {/* Clinic Card 3 */}
              <div style={{
                border: "1px solid #f1f5f9", borderRadius: "14px",
                padding: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <div style={{
                    width: "36px", height: "36px", background: "#fff1f2",
                    borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center"
                  }}>❤️</div>
                  <span style={{
                    background: "#dcfce7", color: "#166534",
                    fontSize: "10px", fontWeight: "600", padding: "3px 8px", borderRadius: "20px"
                  }}>OPEN</span>
                </div>
                <p style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px 0" }}>
                  Care Hospital
                </p>
                <p style={{ fontSize: "11px", color: "#94a3b8", margin: 0 }}>⭐ 4.6 (95 reviews) · 2.5 km</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section style={{
        borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9",
        padding: "24px 48px",
        display: "flex", justifyContent: "center", gap: "80px"
      }}>
        {[
          { icon: "⚙️", text: "Free to Use" },
          { icon: "🚫", text: "No Sign-up" },
          { icon: "🤖", text: "AI Powered" },
          { icon: "🔒", text: "HIPAA Compliant" },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "18px" }}>{item.icon}</span>
            <span style={{ fontSize: "14px", color: "#64748b", fontWeight: "500" }}>{item.text}</span>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section style={{ padding: "80px 48px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#0f172a", margin: "0 0 8px 0" }}>
          Precision Healthcare Tools
        </h2>
        <p style={{ fontSize: "15px", color: "#64748b", margin: "0 0 48px 0" }}>
          Designed for speed, accuracy, and patient-first clinical navigation.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
          {[
            {
              icon: "🤖", color: "#eff6ff", title: "AI Symptom Checker",
              desc: "Analyze symptoms with clinical-grade AI algorithms to get instant triage advice."
            },
            {
              icon: "📍", color: "#f0fdf4", title: "Nearby Clinics",
              desc: "Real-time mapping of healthcare providers with current wait times and ratings."
            },
            {
              icon: "💰", color: "#fffbeb", title: "Cost Transparency",
              desc: "Compare procedure costs and insurance acceptance before you book your visit."
            },
            {
              icon: "🚨", color: "#fff1f2", title: "Emergency Support",
              desc: "One-tap routing to the nearest trauma center with auto-dispatch alerts."
            },
          ].map((f, i) => (
            <div key={i} style={{
              border: "1px solid #f1f5f9", borderRadius: "16px",
              padding: "28px 24px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              transition: "box-shadow 0.2s"
            }}>
              <div style={{
                width: "44px", height: "44px", background: f.color,
                borderRadius: "12px", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "22px", marginBottom: "16px"
              }}>{f.icon}</div>
              <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a", margin: "0 0 10px 0" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS + PRIVACY SECTION */}
      <section style={{ padding: "0 48px 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {/* Stats Card */}
        <div style={{
          background: "#0f172a", borderRadius: "20px",
          padding: "48px 40px", position: "relative", overflow: "hidden"
        }}>
          <div style={{
            position: "absolute", top: 0, right: 0, bottom: 0, left: 0,
            backgroundImage: "radial-gradient(circle at 70% 50%, rgba(37,99,235,0.15) 0%, transparent 60%)"
          }} />
          <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#fff", margin: "0 0 12px 0", position: "relative" }}>
            Global Precision Network
          </h2>
          <p style={{ fontSize: "14px", color: "#94a3b8", margin: "0 0 40px 0", lineHeight: 1.6, position: "relative" }}>
            Connecting patients with verified medical professionals across 12 countries.
            Our network is audited monthly for quality and reliability.
          </p>
          <div style={{ display: "flex", gap: "48px", position: "relative" }}>
            <div>
              <p style={{ fontSize: "36px", fontWeight: "800", color: "#2563eb", margin: "0 0 4px 0" }}>15k+</p>
              <p style={{ fontSize: "12px", color: "#64748b", margin: 0, fontWeight: "600", letterSpacing: "0.05em" }}>
                VERIFIED DOCTORS
              </p>
            </div>
            <div>
              <p style={{ fontSize: "36px", fontWeight: "800", color: "#22c55e", margin: "0 0 4px 0" }}>98%</p>
              <p style={{ fontSize: "12px", color: "#64748b", margin: 0, fontWeight: "600", letterSpacing: "0.05em" }}>
                PATIENT SATISFACTION
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Card */}
        <div style={{
          border: "1px solid #f1f5f9", borderRadius: "20px",
          padding: "48px 40px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)"
        }}>
          <div style={{
            width: "48px", height: "48px", background: "#f0fdf4",
            borderRadius: "12px", display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: "24px", marginBottom: "20px"
          }}>🔒</div>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#0f172a", margin: "0 0 14px 0" }}>
            Patient-First Privacy
          </h3>
          <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.7, margin: "0 0 28px 0" }}>
            Your medical data is encrypted using AES-256 and is never shared without
            your explicit biometric consent.
          </p>
          <button
            onClick={() => navigate("/symptoms")}
            style={{
              background: "none", border: "none", color: "#2563eb",
              fontSize: "14px", fontWeight: "600", cursor: "pointer",
              display: "flex", alignItems: "center", gap: "6px", padding: 0
            }}>
            Learn about Security →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid #f1f5f9",
        padding: "48px 48px 32px",
        display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
        gap: "40px"
      }}>
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <div style={{
              width: "28px", height: "28px", background: "#2563eb",
              borderRadius: "6px", display: "flex", alignItems: "center",
              justifyContent: "center", color: "#fff", fontSize: "16px", fontWeight: "800"
            }}>+</div>
            <span style={{ fontSize: "16px", fontWeight: "700" }}>MediFind</span>
          </div>
          <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6, margin: "0 0 20px 0", maxWidth: "200px" }}>
            Precision clinical network for the modern age. Find care anywhere, instantly.
          </p>
        </div>

        {/* Links */}
        {[
          {
            title: "Medical Services",
            links: ["Find Doctors", "AI Diagnostics", "Specialist Search", "Lab Results"]
          },
          {
            title: "Quick Links",
            links: ["Privacy Policy", "Terms of Service", "Contact Medical Team", "Emergency Protocols"]
          },
          {
            title: "Subscribe",
            isSubscribe: true
          }
        ].map((col, i) => (
          <div key={i}>
            <p style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", margin: "0 0 16px 0" }}>
              {col.title}
            </p>
            {col.isSubscribe ? (
              <div>
                <input
                  placeholder="Email address"
                  style={{
                    width: "100%", padding: "10px 14px",
                    border: "1px solid #e2e8f0", borderRadius: "8px",
                    fontSize: "13px", marginBottom: "10px",
                    boxSizing: "border-box', outline: 'none"
                  }}
                />
                <button
                  onClick={() => navigate("/symptoms")}
                  style={{
                    width: "100%", padding: "10px",
                    background: "#2563eb", color: "#fff",
                    border: "none", borderRadius: "8px",
                    fontSize: "13px", fontWeight: "600", cursor: "pointer"
                  }}>
                  Join Network
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {col.links.map((link, j) => (
                  <a key={j} href="#" style={{ fontSize: "13px", color: "#64748b", textDecoration: "none" }}>
                    {link}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </footer>

      {/* Footer Bottom */}
      <div style={{
        borderTop: "1px solid #f1f5f9", padding: "20px 48px",
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <p style={{ fontSize: "13px", color: "#94a3b8", margin: 0 }}>
          © 2026 MediFind. Precision Clinical Network.
        </p>
        <div style={{ display: "flex", gap: "16px" }}>
          {["🌐", "↗", "✉️"].map((icon, i) => (
            <span key={i} style={{ fontSize: "16px", color: "#94a3b8", cursor: "pointer" }}>{icon}</span>
          ))}
        </div>
      </div>

    </div>
  );
}