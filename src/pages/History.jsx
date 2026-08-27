import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

const QUESTIONS = {
  en: [
    {
      id: "chief_complaint",
      text: "What is your main health problem today?",
      options: ["Fever", "Cough", "Chest Pain", "Stomach Pain", "Headache", "Weakness", "Other"],
    },
    {
      id: "duration",
      text: "How long have you had this problem?",
      options: ["Less than 1 day", "1–3 days", "4–7 days", "1–2 weeks", "More than 2 weeks"],
    },
    {
      id: "severity",
      text: "How severe is it? (1 = mild, 10 = very severe)",
      options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
    {
      id: "past_history",
      text: "Do you have any long-term illness?",
      options: ["Diabetes", "Hypertension", "Asthma", "Heart disease", "None", "Not sure"],
    },
    {
      id: "allergies",
      text: "Do you have any allergies?",
      options: ["No known allergies", "Medicine allergy", "Food allergy", "Not sure"],
    },
  ],
  hi: [
    {
      id: "chief_complaint",
      text: "आज आपकी मुख्य स्वास्थ्य समस्या क्या है?",
      options: ["बुखार", "खांसी", "छाती में दर्द", "पेट दर्द", "सिरदर्द", "कमजोरी", "अन्य"],
    },
    {
      id: "duration",
      text: "यह समस्या कितने समय से है?",
      options: ["1 दिन से कम", "1–3 दिन", "4–7 दिन", "1–2 सप्ताह", "2 सप्ताह से अधिक"],
    },
    {
      id: "severity",
      text: "तकलीफ कितनी तेज़ है? (1 = हल्की, 10 = बहुत तेज़)",
      options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
    {
      id: "past_history",
      text: "क्या आपको कोई पुरानी बीमारी है?",
      options: ["मधुमेह", "उच्च रक्तचाप", "दमा", "हृदय रोग", "कोई नहीं", "पता नहीं"],
    },
    {
      id: "allergies",
      text: "क्या आपको कोई एलर्जी है?",
      options: ["कोई ज्ञात एलर्जी नहीं", "दवा एलर्जी", "भोजन एलर्जी", "पता नहीं"],
    },
  ],
  ta: [
    {
      id: "chief_complaint",
      text: "இன்று உங்களின் முக்கிய சுகாதார பிரச்சனை என்ன?",
      options: ["காய்ச்சல்", "இருமல்", "நெஞ்சு வலி", "வயிறு வலி", "தலைவலி", "பலவீனம்", "மற்றவை"],
    },
    {
      id: "duration",
      text: "இந்த பிரச்சனை எவ்வளவு காலமாக உள்ளது?",
      options: ["1 நாளுக்குக் குறைவாக", "1-3 நாட்கள்", "4-7 நாட்கள்", "1-2 வாரங்கள்", "2 வாரங்களுக்கு மேல்"],
    },
    {
      id: "severity",
      text: "பாதிப்பு எவ்வளவு தீவிரமானது? (1 = லேசானது, 10 = மிகவும் கடுமையானது)",
      options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
    {
      id: "past_history",
      text: "உங்களுக்கு நீண்டகால நோய் ஏதேனும் உள்ளதா?",
      options: ["நீரிழிவு நோய்", "உயர் இரத்த அழுத்தம்", "ஆஸ்துமா", "இதய நோய்", "எதுவுமில்லை", "தெரியவில்லை"],
    },
    {
      id: "allergies",
      text: "உங்களுக்கு ஏதேனும் ஒவ்வாமை உள்ளதா?",
      options: ["ஒவ்வாமை இல்லை", "மருந்து ஒவ்வாமை", "உணவு ஒவ்வாமை", "தெரியவில்லை"],
    },
  ],
  te: [
    {
      id: "chief_complaint",
      text: "ఈ రోజు మీ ముఖ్య ఆరోగ్య సమస్య ఏమిటి?",
      options: ["జ్వరం", "దగ్గు", "ఛాతీ నొప్పి", "కడుపు నొప్పి", "తలనొప్పి", "నీరసం", "ఇతర"],
    },
    {
      id: "duration",
      text: "ఈ సమస్య ఎంతకాలంగా ఉంది?",
      options: ["1 రోజు కంటే తక్కువ", "1-3 రోజులు", "4-7 రోజులు", "1-2 వారాలు", "2 వారాల కంటే ఎక్కువ"],
    },
    {
      id: "severity",
      text: "సమస్య ఎంత తీవ్రంగా ఉంది? (1 = స్వల్పం, 10 = చాలా తీవ్రం)",
      options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
    {
      id: "past_history",
      text: "మీకు ఏదైనా దీర్ఘకాలిక అనారోగ్యం ఉందా?",
      options: ["మధుమేహం", "అధిక రక్తపోటు", "ఆస్తమా", "గుండె జబ్బు", "ఏదీ లేదు", "తెలియదు"],
    },
    {
      id: "allergies",
      text: "మీకు ఏదైనా అలెర్జీ ఉందా?",
      options: ["అలెర్జీలు లేవు", "మందుల అలెర్జీ", "ఆహార అలెర్జీ", "తెలియదు"],
    },
  ],
  bn: [
    {
      id: "chief_complaint",
      text: "আজ আপনার প্রধান স্বাস্থ্য সমস্যা কী?",
      options: ["জ্বর", "কাশি", "বুক ব্যথা", "পেট ব্যথা", "মাথা ব্যথা", "দুর্বলতা", "অন্যান্য"],
    },
    {
      id: "duration",
      text: "কত দিন ধরে এই সমস্যা হচ্ছে?",
      options: ["১ দিনের কম", "১-৩ দিন", "৪-৭ দিন", "১-২ সপ্তাহ", "২ সপ্তাহের বেশি"],
    },
    {
      id: "severity",
      text: "কষ্ট কতটা তীব্র? (১ = হালকা, ১০ = খুব তীব্র)",
      options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
    {
      id: "past_history",
      text: "আপনার কি দীর্ঘমেয়াদী কোনো রোগ আছে?",
      options: ["ডায়াবেটিস", "উচ্চ রক্তচাপ", "অ্যাজমা", "হৃদরোগ", "কোনোটিই নয়", "জানা নেই"],
    },
    {
      id: "allergies",
      text: "আপনার কি কোনো অ্যালার্জি আছে?",
      options: ["কোনো অ্যালার্জি নেই", "ওষুধের অ্যালার্জি", "খাবারের অ্যালার্জি", "জানা নেই"],
    },
  ],
  mr: [
    {
      id: "chief_complaint",
      text: "आज तुमची मुख्य आरोग्य समस्या काय आहे?",
      options: ["ताप", "खोकला", "छातीत दुखणे", "पोटदुखी", "डोकेदुखी", "अशक्तपणा", "इतर"],
    },
    {
      id: "duration",
      text: "ही समस्या किती दिवसांपासून आहे?",
      options: ["१ दिवसापेक्षा कमी", "१-३ दिवस", "४-७ दिवस", "१-२ आठवडे", "२ आठवड्यांपेक्षा जास्त"],
    },
    {
      id: "severity",
      text: "त्रास किती तीव्र आहे? (१ = सौम्य, १० = खूप तीव्र)",
      options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
    {
      id: "past_history",
      text: "तुम्हाला कोणताही जुना आजार आहे का?",
      options: ["मधुमेह", "उच्च रक्तदाब", "दमा", "हृदयरोग", "काहीही नाही", "माहित नाही"],
    },
    {
      id: "allergies",
      text: "तुम्हाला कोणतीही ॲलर्जी आहे का?",
      options: ["ॲलर्जी नाही", "औषध ॲलर्जी", "अन्न ॲलर्जी", "माहित नाही"],
    },
  ],
};

const OTHER_WORDS = ["other", "अन्य", "மற்றவை", "ఇతర", "অন্যান্য", "इतर"];

function isOtherOption(opt) {
  return OTHER_WORDS.includes(String(opt).toLowerCase().trim());
}

function isRedFlag(value) {
  const v = String(value).toLowerCase();
  return (
    v.includes("chest") ||
    v.includes("छाती") ||
    v.includes("நெஞ்சு") ||
    v.includes("ఛాతీ") ||
    v.includes("বুক") ||
    v === "9" ||
    v === "10"
  );
}

function History() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const questions = QUESTIONS[lang] || QUESTIONS.en;
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [customText, setCustomText] = useState("");

  const q = questions[idx];
  const progress = ((idx + 1) / questions.length) * 100;

  const saveAnswer = (value) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    sessionStorage.setItem("medikiosk_answers", JSON.stringify(next));

    setShowOtherInput(false);
    setCustomText("");

    if (idx < questions.length - 1) {
      setIdx(idx + 1);
    } else {
      navigate("/documents");
    }
  };

  const handleOptionClick = (opt) => {
    if (isOtherOption(opt)) {
      setShowOtherInput(true);
    } else {
      saveAnswer(opt);
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (customText.trim()) {
      saveAnswer(customText.trim());
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>
          {tr("hist_step")} {idx + 1}/{questions.length}
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>{tr("hist_eyebrow")}</p>

          <div style={styles.barTrack}>
            <div style={{ ...styles.barFill, width: `${progress}%` }} />
          </div>

          <h1 style={styles.title}>{q.text}</h1>
          <p style={styles.desc}>{tr("hist_desc")}</p>

          {!showOtherInput ? (
            <div style={styles.grid}>
              {q.options.map((opt) => {
                const danger = isRedFlag(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleOptionClick(opt)}
                    style={{
                      ...styles.optBtn,
                      ...(danger ? styles.optDanger : {}),
                    }}
                  >
                    {opt}
                    {danger ? " 🚩" : ""}
                  </button>
                );
              })}
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} style={styles.customBox}>
              <label style={styles.customLabel}>
                Specify your health problem / अपनी समस्या लिखें:
              </label>
              <input
                type="text"
                autoFocus
                placeholder="e.g. Back pain, Skin rash, Eye pain..."
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                style={styles.customInput}
              />
              <div style={styles.customActions}>
                <button
                  type="button"
                  style={styles.cancelBtn}
                  onClick={() => setShowOtherInput(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!customText.trim()}
                  style={{
                    ...styles.submitBtn,
                    opacity: customText.trim() ? 1 : 0.5,
                  }}
                >
                  {tr("continue")}
                </button>
              </div>
            </form>
          )}

          <div style={styles.notice}>{tr("hist_notice")}</div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.backBtn}
              onClick={() => {
                if (showOtherInput) {
                  setShowOtherInput(false);
                } else if (idx === 0) {
                  navigate("/patient-mode");
                } else {
                  setIdx(idx - 1);
                }
              }}
            >
              {tr("back")}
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
    margin: "0 0 14px",
    fontSize: "0.8rem",
    fontWeight: 700,
    letterSpacing: "0.08em",
    color: "#2563eb",
  },
  barTrack: {
    height: "8px",
    background: "#e2e8f0",
    borderRadius: "99px",
    overflow: "hidden",
    marginBottom: "22px",
  },
  barFill: {
    height: "100%",
    background: "#2563eb",
    borderRadius: "99px",
  },
  title: {
    margin: "0 0 10px",
    fontSize: "1.7rem",
    fontWeight: 800,
    color: "#0f172a",
    lineHeight: 1.3,
  },
  desc: {
    margin: "0 0 22px",
    fontSize: "1rem",
    color: "#64748b",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
    gap: "12px",
    marginBottom: "18px",
  },
  optBtn: {
    minHeight: "64px",
    padding: "14px 12px",
    borderRadius: "14px",
    border: "2px solid #e2e8f0",
    background: "#f8fafc",
    color: "#0f172a",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
  },
  optDanger: {
    border: "2px solid #fca5a5",
    background: "#fef2f2",
    color: "#b91c1c",
  },
  customBox: {
    marginBottom: "20px",
    background: "#f8fafc",
    border: "1.5px solid #cbd5e1",
    borderRadius: "14px",
    padding: "18px",
  },
  customLabel: {
    display: "block",
    fontSize: "0.95rem",
    fontWeight: 700,
    color: "#0f172a",
    marginBottom: "10px",
  },
  customInput: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "2px solid #2563eb",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "14px",
  },
  customActions: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
  },
  cancelBtn: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    background: "#ffffff",
    color: "#475569",
    fontWeight: 600,
    cursor: "pointer",
  },
  submitBtn: {
    padding: "10px 22px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
  notice: {
    marginBottom: "22px",
    fontSize: "0.9rem",
    color: "#1d4ed8",
    background: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: "10px",
    padding: "12px 14px",
    fontWeight: 600,
  },
  actions: {
    display: "flex",
    justifyContent: "flex-start",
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
};

export default History;
