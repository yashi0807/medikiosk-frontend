import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { t } from "../translations";

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "mr", label: "Marathi", native: "मराठी" },
];

function Language() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(
    sessionStorage.getItem("medikiosk_language") || "en"
  );

  // selected language ke hisaab se text
  const tr = (key) => t(selected, key);

  const handleSelect = (code) => {
    setSelected(code);
    sessionStorage.setItem("medikiosk_language", code);
  };

  const handleContinue = () => {
    sessionStorage.setItem("medikiosk_language", selected);
    navigate("/registration");
  };

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("lang_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>{tr("lang_eyebrow")}</p>
          <h1 style={styles.title}>{tr("lang_title")}</h1>
          <p style={styles.desc}>{tr("lang_desc")}</p>

          <div style={styles.grid}>
            {LANGUAGES.map((lang) => {
              const active = selected === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelect(lang.code)}
                  style={{
                    ...styles.langBtn,
                    ...(active ? styles.langBtnActive : {}),
                  }}
                >
                  <span style={styles.native}>{lang.native}</span>
                  <span style={styles.label}>{lang.label}</span>
                </button>
              );
            })}
          </div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.backBtn}
              onClick={() => navigate("/")}
            >
              {tr("back")}
            </button>

            <button
              type="button"
              style={styles.continueBtn}
              onClick={handleContinue}
            >
              {tr("continue")}
            </button>
          </div>
        </div>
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
  step: {
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#64748b",
  },
  main: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "48px 20px 60px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "40px 36px",
    boxShadow: "0 10px 40px rgba(15, 23, 42, 0.06)",
    border: "1px solid #e8eef7",
  },
  eyebrow: {
    margin: "0 0 8px",
    fontSize: "0.8rem",
    fontWeight: 700,
    letterSpacing: "0.08em",
    color: "#2563eb",
  },
  title: {
    margin: "0 0 10px",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  desc: {
    margin: "0 0 28px",
    fontSize: "1.05rem",
    color: "#64748b",
    lineHeight: 1.5,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
    gap: "14px",
    marginBottom: "32px",
  },
  langBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    minHeight: "88px",
    padding: "16px 12px",
    borderRadius: "14px",
    border: "2px solid #e2e8f0",
    background: "#f8fafc",
    cursor: "pointer",
  },
  langBtnActive: {
    border: "2px solid #2563eb",
    background: "#eff6ff",
    boxShadow: "0 0 0 4px rgba(37, 99, 235, 0.15)",
  },
  native: {
    fontSize: "1.25rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: 600,
    color: "#64748b",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
  },
  backBtn: {
    padding: "12px 22px",
    borderRadius: "10px",
    border: "1.5px solid #cbd5e1",
    background: "#ffffff",
    color: "#334155",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
  },
  continueBtn: {
    padding: "12px 28px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 8px 18px rgba(37, 99, 235, 0.25)",
  },
};

export default Language;