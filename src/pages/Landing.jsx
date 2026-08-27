

import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.navLinks}>
          <button style={styles.navBtn} onClick={() => navigate("/language")}>
            Patient
          </button>
          <button style={styles.navBtn} onClick={() => navigate("/doctor")}>
            Doctor Portal
          </button>
        </div>
      </header>

      <main style={styles.hero}>
        <div style={styles.iconWrap}>
          <div style={styles.icon}>🏥</div>
        </div>

        <h1 style={styles.title}>MediKiosk</h1>

        <h2 style={styles.subtitle}>
          AI-POWERED CLINICAL HISTORY TAKING
        </h2>

        <p style={styles.desc}>
          A smart and simple way to share your medical history and get a better
          healthcare experience.
        </p>

        <button
          style={styles.primaryBtn}
          onClick={() => navigate("/language")}
        >
          Start Patient Journey
        </button>

        <p style={styles.safety}>
          Documentation and triage support only. Final decision by doctor.
        </p>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f8fc",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "#ffffff",
    borderBottom: "1px solid #e5eaf0",
  },
  logo: {
    fontSize: "1.4rem",
    fontWeight: 700,
    color: "#2563eb",
    cursor: "pointer",
  },
  navLinks: {
    display: "flex",
    gap: "12px",
  },
  navBtn: {
    background: "transparent",
    border: "none",
    color: "#334155",
    fontSize: "0.95rem",
    fontWeight: 600,
    cursor: "pointer",
    padding: "8px 14px",
    borderRadius: "8px",
  },
  hero: {
    maxWidth: "640px",
    margin: "0 auto",
    padding: "80px 24px 60px",
    textAlign: "center",
  },
  iconWrap: {
    marginBottom: "20px",
  },
  icon: {
    fontSize: "56px",
    lineHeight: 1,
  },
  title: {
    fontSize: "2.6rem",
    fontWeight: 800,
    color: "#2563eb",
    margin: "0 0 12px",
  },
  subtitle: {
    fontSize: "1.05rem",
    fontWeight: 700,
    color: "#0f172a",
    letterSpacing: "0.04em",
    margin: "0 0 16px",
  },
  desc: {
    fontSize: "1.05rem",
    color: "#64748b",
    lineHeight: 1.6,
    margin: "0 auto 32px",
    maxWidth: "480px",
  },
  primaryBtn: {
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    padding: "14px 32px",
    fontSize: "1.05rem",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.25)",
  },
  safety: {
    marginTop: "28px",
    fontSize: "0.85rem",
    color: "#94a3b8",
  },
};

export default Landing;
