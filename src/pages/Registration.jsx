import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

function Registration() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    abha: "",
  });

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const canContinue =
    form.name.trim().length > 1 &&
    form.age !== "" &&
    Number(form.age) > 0 &&
    form.gender !== "" &&
    form.phone.length === 10;

  const handleContinue = () => {
    if (!canContinue) return;

    const language = getLang();

    sessionStorage.setItem(
      "medikiosk_patient",
      JSON.stringify({ ...form, language })
    );

    navigate("/consent");
  };

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("reg_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>{tr("reg_eyebrow")}</p>
          <h1 style={styles.title}>{tr("reg_title")}</h1>
          <p style={styles.desc}>{tr("reg_desc")}</p>

          <div style={styles.formGrid}>
            <label style={styles.label}>
              {tr("full_name")}
              <input
                style={styles.input}
                type="text"
                placeholder={tr("name_ph")}
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </label>

            <label style={styles.label}>
              {tr("age")}
              <input
                style={styles.input}
                type="number"
                min="1"
                max="120"
                placeholder={tr("years_ph")}
                value={form.age}
                onChange={(e) => update("age", e.target.value)}
              />
            </label>

            <label style={styles.label}>
              {tr("gender")}
              <select
                style={styles.input}
                value={form.gender}
                onChange={(e) => update("gender", e.target.value)}
              >
                <option value="">{tr("select")}</option>
                <option value="Male">{tr("male")}</option>
                <option value="Female">{tr("female")}</option>
                <option value="Other">{tr("other")}</option>
              </select>
            </label>

            <label style={styles.label}>
              {tr("phone")}
              <input
                style={styles.input}
                type="tel"
                maxLength={10}
                placeholder={tr("phone_ph")}
                value={form.phone}
                onChange={(e) =>
                  update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                }
              />
            </label>

            <label style={{ ...styles.label, gridColumn: "1 / -1" }}>
              {tr("abha")}
              <input
                style={styles.input}
                type="text"
                placeholder="XX-XXXX-XXXX-XXXX"
                value={form.abha}
                onChange={(e) => update("abha", e.target.value)}
              />
            </label>
          </div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.backBtn}
              onClick={() => navigate("/language")}
            >
              {tr("back")}
            </button>

            <button
              type="button"
              style={{
                ...styles.continueBtn,
                opacity: canContinue ? 1 : 0.5,
                cursor: canContinue ? "pointer" : "not-allowed",
              }}
              disabled={!canContinue}
              onClick={handleContinue}
            >
              {tr("continue_consent")}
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
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginBottom: "28px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    fontSize: "0.9rem",
    fontWeight: 700,
    color: "#334155",
  },
  input: {
    border: "1.5px solid #cbd5e1",
    borderRadius: "10px",
    padding: "12px 14px",
    fontSize: "1rem",
    fontFamily: "inherit",
    outline: "none",
    background: "#ffffff",
    color: "#0f172a",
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
    boxShadow: "0 8px 18px rgba(37, 99, 235, 0.25)",
  },
};

export default Registration;