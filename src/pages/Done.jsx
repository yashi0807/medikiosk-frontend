import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

function Done() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <div style={{ fontSize: "3rem", marginBottom: "10px" }}>✅</div>
          <h1 style={styles.title}>{tr("done_title")}</h1>
          <p style={styles.desc}>{tr("done_desc")}</p>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.secondaryBtn}
              onClick={() => navigate("/doctor")}
            >
              {tr("done_open_doc")}
            </button>
            <button
              type="button"
              style={styles.primaryBtn}
              onClick={() => navigate("/")}
            >
              {tr("done_home")}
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
  main: {
    maxWidth: "640px",
    margin: "0 auto",
    padding: "48px 20px 60px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "40px 36px",
    boxShadow: "0 10px 40px rgba(15, 23, 42, 0.06)",
    border: "1px solid #e8eef7",
    textAlign: "center",
  },
  title: {
    margin: "0 0 10px",
    fontSize: "1.8rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  desc: {
    margin: "0 0 28px",
    fontSize: "1.05rem",
    color: "#64748b",
    lineHeight: 1.5,
  },
  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  primaryBtn: {
    padding: "12px 28px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "12px 22px",
    borderRadius: "10px",
    border: "1.5px solid #cbd5e1",
    background: "#ffffff",
    color: "#334155",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default Done;