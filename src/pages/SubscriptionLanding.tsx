import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Finance Buddy app. Switch to https://buddy.kidsinbusiness.gr once that address works.
const FINANCE_BUDDY_URL = "https://junior-finance-buddy.vercel.app";

const SubscriptionLanding = () => {
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [bookCode, setBookCode] = useState("");
  const navigate = useNavigate();

  const handleCodeSubmit = () => {
    if (bookCode.trim()) {
      navigate("/book-login");
    }
  };

  const cardBase = {
    borderRadius: 20,
    padding: 32,
    maxWidth: 300,
    width: "100%",
    textAlign: "center" as const,
  };

  const features = [
    { icon: "📖", title: "16 κεφάλαια", desc: "Διαδραστικό περιεχόμενο για παιδιά 7–12 ετών" },
    { icon: "🎮", title: "Παιχνίδι αγοράς", desc: "Εφαρμόζεις όσα έμαθες σε ένα παιχνίδι" },
    { icon: "✅", title: "Κουίζ και αξιολόγηση", desc: "Τεστ γνώσεων ανά κεφάλαιο" },
    { icon: "👨‍👩‍👧", title: "Πίνακας γονιού", desc: "Παρακολούθηση προόδου" },
  ];

  const parentBenefits = [
    "Παρακολούθησε την πρόοδο του παιδιού σου με μια ματιά",
    "Όρισε ευέλικτες παραμέτρους μάθησης",
    "Γιόρτασε τις υγιείς οικονομικές συνήθειες",
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FFFBF2", fontFamily: "'Segoe UI', Arial, sans-serif", margin: 0, padding: 0 }}>
      {/* Header */}
      <header style={{ backgroundColor: "#fff", borderBottom: "1px solid rgba(0,0,0,0.06)", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <img src="/logo.png" alt="Kids in Business" style={{ height: 44 }} />
        <nav style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <a href="/book" style={{ color: "#4B2A86", textDecoration: "none", fontSize: 14, fontWeight: 700 }}>Το βιβλίο</a>
          <a href="/auth" style={{ color: "#fff", textDecoration: "none", fontSize: 14, fontWeight: 700, backgroundColor: "#4B2A86", padding: "8px 20px", borderRadius: 999 }}>Σύνδεση</a>
        </nav>
      </header>

      {/* Hero */}
      <section style={{ background: "linear-gradient(160deg, #5FB8B2 0%, #3E9C97 100%)", color: "#fff", textAlign: "center", padding: "60px 24px 100px" }}>
        {/* No age here: the book and the app are for different ages (shown on each). */}

        <h1 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 900, lineHeight: 1.15, margin: "0 auto 22px", maxWidth: 680 }}>
          Μικροί Επενδυτές,<br /><span style={{ color: "#FDE047" }}>Μεγάλο Μέλλον</span>
        </h1>
        <p style={{ fontSize: "clamp(15px, 2.5vw, 18px)", opacity: 0.82, maxWidth: 560, margin: "0 auto 28px", lineHeight: 1.7 }}>
          Μάθε για χρήματα, αποταμίευση, επενδύσεις και επιχειρηματικότητα — μέσα από κεφάλαια, κουίζ και παιχνίδια.
        </p>

        {/* Feature badges */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 28 }}>
          {["📚 16 κεφάλαια", "🎮 Παιχνίδι αγοράς", "✅ Κουίζ"].map((t) => (
            <span key={t} style={{ backgroundColor: "rgba(255,255,255,0.2)", fontWeight: 700, borderRadius: 20, padding: "6px 16px", fontSize: 13 }}>{t}</span>
          ))}
        </div>

        {/* Social proof */}
        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, opacity: 0.75, display: "flex", alignItems: "center", gap: 6 }}>
            🏆 Βραβευμένο από το JA Greece
          </span>
          <span style={{ fontSize: 13, opacity: 0.75, display: "flex", alignItems: "center", gap: 6 }}>
            📰 Όπως αναφέρθηκε στο WIRED Greece
          </span>
        </div>

        {/* Badge image */}
        <div style={{ marginTop: 32, display: "flex", justifyContent: "center" }}>
          <img
            src="/badge-mikroi-ependytes.png"
            alt="Μικροί Επενδυτές, Μεγάλο Μέλλον"
            style={{ width: 200, height: 200, objectFit: "contain", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.3))" }}
          />
        </div>
      </section>

      {/* Book code card. Subscription and bundle cards removed until there is a company to sell them. */}
      <section style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center", padding: "0 24px 56px", marginTop: -56 }}>
        {/* Card 1 — Book Code */}
        <div style={{ ...cardBase, backgroundColor: "#fff", boxShadow: "0 8px 32px rgba(39,15,87,0.13)" }}>
          <div style={{ fontSize: 46, marginBottom: 12 }}>📚</div>
          <h2 style={{ color: "#4B2A86", fontSize: 20, fontWeight: 800, margin: "0 0 8px" }}>Έχω το βιβλίο</h2>
          <p style={{ color: "#5a4070", fontSize: 12, fontWeight: 700, margin: "0 0 10px" }}>Για παιδιά 7–12 ετών</p>
          <p style={{ color: "#5a4070", fontSize: 14, lineHeight: 1.7, margin: "0 0 20px" }}>
            Αγόρασες το βιβλίο; Γράψε τον κωδικό του βιβλίου και μπες <strong>δωρεάν</strong> στην πλατφόρμα.
          </p>
          {!showCodeInput ? (
            <button onClick={() => setShowCodeInput(true)}
              style={{ backgroundColor: "#4B2A86", color: "#FFFBF2", border: "none", borderRadius: 10, padding: "12px 20px", fontSize: 15, fontWeight: 700, cursor: "pointer", width: "100%" }}>
              Γράψε τον κωδικό →
            </button>
          ) : (
            <div style={{ textAlign: "left" }}>
              <input
                type="text"
                value={bookCode}
                onChange={(e) => setBookCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCodeSubmit()}
                placeholder="Κωδικός βιβλίου"
                autoFocus
                style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "2px solid #4B2A86", fontSize: 14, marginBottom: 8, boxSizing: "border-box" as const, outline: "none" }}
              />
              <button onClick={handleCodeSubmit}
                style={{ backgroundColor: "#4B2A86", color: "#FFFBF2", border: "none", borderRadius: 10, padding: "11px 20px", fontSize: 14, fontWeight: 700, cursor: "pointer", width: "100%" }}>
                Ενεργοποίηση
              </button>
            </div>
          )}
          <p style={{ fontSize: 12, color: "#888", margin: "12px 0 0" }}>🎁 Δωρεάν με κάθε αγορά βιβλίου</p>
          <a
            href="https://fylatos.com/shop/%ce%bc%ce%b9%ce%ba%cf%81%ce%bf%ce%af-%ce%b5%cf%80%ce%b5%ce%bd%ce%b4%cf%85%cf%84%ce%ad%cf%82-%ce%bc%ce%b5%ce%b3%ce%ac%ce%bb%ce%bf-%ce%bc%ce%ad%ce%bb%ce%bb%ce%bf%ce%bd/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "block", marginTop: 14, backgroundColor: "#f4b400", color: "#1a0a3d", borderRadius: 10, padding: "11px 20px", fontSize: 15, fontWeight: 800, textDecoration: "none" }}
          >
            🛒 Αγόρασε το βιβλίο
          </a>
        </div>
      </section>

      {/* New app — Beta. ?from=book lets Finance Buddy count sign-ups that came from here. */}
      <section style={{ padding: "0 24px 56px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto", background: "linear-gradient(135deg, #6d28d9, #a855f7)", color: "#fff", borderRadius: 20, padding: "24px 28px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20, boxShadow: "0 8px 32px rgba(109,40,217,0.25)" }}>
          <div style={{ fontSize: 44 }}>🤖</div>
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <span style={{ display: "inline-block", backgroundColor: "#f4b400", color: "#1a0a3d", fontSize: 11, fontWeight: 900, padding: "3px 10px", borderRadius: 20, letterSpacing: 1 }}>
              ΝΕΟ · BETA
            </span>
            <h2 style={{ fontSize: 20, fontWeight: 800, margin: "8px 0 6px" }}>Kids in Business Finance Buddy</h2>
            <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.92 }}>
              Η νέα μας εφαρμογή για παιδιά 12+: χαρτζιλίκι και στόχοι, εικονικές επενδύσεις σε πραγματικές
              μετοχές και τη δική τους startup. Δωρεάν όσο διαρκεί η δοκιμαστική περίοδος. Την εγγραφή την κάνει ο γονιός.
            </p>
          </div>
          <a
            href={`${FINANCE_BUDDY_URL}/signup?from=book`}
            style={{ backgroundColor: "#fff", color: "#5b21b6", borderRadius: 10, padding: "12px 20px", fontSize: 15, fontWeight: 900, textDecoration: "none", whiteSpace: "nowrap" }}
          >
            Δοκίμασέ τη δωρεάν →
          </a>
        </div>
      </section>

      {/* Features */}
      <section style={{ backgroundColor: "#4B2A86", color: "#fff", padding: "56px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 800, margin: "0 0 10px" }}>Τι περιλαμβάνει η πλατφόρμα</h2>
        <p style={{ opacity: 0.65, margin: "0 0 40px", fontSize: 15 }}>Όλα όσα χρειάζεται ένας μικρός επενδυτής</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center", maxWidth: 860, margin: "0 auto" }}>
          {features.map((f) => (
            <div key={f.title} style={{ backgroundColor: "rgba(255,249,233,0.08)", borderRadius: 14, padding: "24px 18px", maxWidth: 185, width: "100%", border: "1px solid rgba(255,249,233,0.10)" }}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.4, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 12, opacity: 0.72, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Parent Section */}
      <section style={{ backgroundColor: "#FFFBF2", padding: "64px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase" as const, color: "#5a4070", fontWeight: 700, marginBottom: 12 }}>
          Φτιαγμένο για γονείς
        </p>
        <h2 style={{ fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 900, color: "#4B2A86", margin: "0 auto 36px", maxWidth: 560, lineHeight: 1.3 }}>
          Περισσότερη αυτοπεποίθηση στα παιδιά σου, κάθε ημέρα.
        </h2>
        <ul style={{ listStyle: "none", padding: 0, maxWidth: 460, margin: "0 auto", textAlign: "left" as const }}>
          {parentBenefits.map((item) => (
            <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 14, fontSize: 16, color: "#4B2A86", marginBottom: 18, lineHeight: 1.5 }}>
              <span style={{ color: "#5a4070", fontWeight: 900, fontSize: 18, flexShrink: 0, marginTop: 1 }}>✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "#fff", color: "#6b7280", padding: "28px 24px", textAlign: "center" }}>
        <img src="/logo.png" alt="Kids in Business" style={{ height: 30, marginBottom: 10, display: "block", margin: "0 auto 10px" }} />
        <p style={{ margin: "8px 0 0", fontSize: 13 }}>
          © 2026 Kids in Business ·{" "}
          <a href="/privacy" style={{ color: "#4B2A86" }}>Πολιτική Απορρήτου</a>
        </p>
      </footer>
    </div>
  );
};

export default SubscriptionLanding;
