import { useNavigate, Link } from "react-router-dom";
import { BOOK_CHAPTERS, TOTAL_COINS } from "@/config/bookConfig";

// Αρχική σελίδα του βιβλίου για επισκέπτες (χωρίς σύνδεση).
// Κρατά το λογότυπο Kids in Business και το σήμα του βιβλίου.

const FREE_CHAPTERS = 3;
const PURPLE = "#4B2A86";
const TEAL = "#5FB8B2";
// Σελίδα αγοράς του βιβλίου
const BUY_URL =
  "https://fylatos.com/shop/%ce%bc%ce%b9%ce%ba%cf%81%ce%bf%ce%af-%ce%b5%cf%80%ce%b5%ce%bd%ce%b4%cf%85%cf%84%ce%ad%cf%82-%ce%bc%ce%b5%ce%b3%ce%ac%ce%bb%ce%bf-%ce%bc%ce%ad%ce%bb%ce%bb%ce%bf%ce%bd/";

const ISLANDS = [
  { name: "Το Νησί της Ανακάλυψης", emoji: "🏝️", bg: "from-amber-100 to-orange-100", chapters: BOOK_CHAPTERS.slice(0, 4) },
  { name: "Το Νησί της Σοφίας", emoji: "🌴", bg: "from-emerald-100 to-teal-100", chapters: BOOK_CHAPTERS.slice(4, 8) },
  { name: "Το Νησί του Χρήματος", emoji: "⛵", bg: "from-sky-100 to-blue-100", chapters: BOOK_CHAPTERS.slice(8, 12) },
  { name: "Το Νησί των Επενδυτών", emoji: "🏆", bg: "from-violet-100 to-fuchsia-100", chapters: BOOK_CHAPTERS.slice(12, 16) },
];

const STEPS = [
  { emoji: "📖", title: "Διάβασε", text: "Κάθε κεφάλαιο έχει μια μικρή ιστορία και απλά παραδείγματα." },
  { emoji: "🧩", title: "Λύσε το κουίζ", text: "Λίγες ερωτήσεις για να δεις τι έμαθες. Μπορείς να ξαναδοκιμάσεις!" },
  { emoji: "🪙", title: "Μάζεψε νομίσματα", text: "Κέρδισε νομίσματα και ένα badge για κάθε κεφάλαιο που τελειώνεις." },
];

export default function BookLanding({ audioSrc }: { audioSrc: string }) {
  const navigate = useNavigate();
  const first = BOOK_CHAPTERS[0];

  return (
    <div className="min-h-screen bg-[#FFFBF2] text-gray-800">
      {/* Μενού */}
      <header className="sticky top-0 z-20 border-b border-black/5 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button onClick={() => navigate("/")} title="Επιστροφή στην αρχική" className="shrink-0 hover:opacity-80">
            <img src="/logo.png" alt="Kids in Business" className="h-10 w-auto" />
          </button>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-gray-600 md:flex">
            <a href="#nisia" className="hover:text-gray-900">Τα 4 νησιά</a>
            <a href="#pos" className="hover:text-gray-900">Πώς παίζεται</a>
            <a href="#goneis" className="hover:text-gray-900">Για γονείς</a>
            <a href="#syggrafeas" className="hover:text-gray-900">Η συγγραφέας</a>
          </nav>
          <button
            onClick={() => navigate("/book-login")}
            className="rounded-full px-5 py-2 text-sm font-bold text-white shadow-sm hover:opacity-90"
            style={{ background: PURPLE }}
          >
            Σύνδεση
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${TEAL} 0%, #3E9C97 100%)` }}>
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-yellow-300/20" />
        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-4 py-14 md:py-20">
          <div className="min-w-0 flex-[1_1_420px] text-white">
            <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-bold">
              📚 Για παιδιά 7–12 ετών
            </span>
            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Ταξίδεψε σε 4 νησιά.
              <br />
              <span className="text-yellow-300">Γίνε Μικρός Επενδυτής!</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              Το βιβλίο «Μικροί Επενδυτές, Μεγάλο Μέλλον» ζωντανεύει εδώ: {BOOK_CHAPTERS.length} κεφάλαια
              με ιστορίες, κουίζ, νομίσματα και badges (διακρίσεις). Τα {FREE_CHAPTERS} πρώτα κεφάλαια είναι δωρεάν.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate(`/book/${first.id}`)}
                className="rounded-2xl bg-yellow-300 px-6 py-3 text-base font-black text-[#3B2170] shadow-lg hover:bg-yellow-200"
              >
                Ξεκίνα δωρεάν το 1ο κεφάλαιο 🚀
              </button>
              <button
                onClick={() => navigate("/book-login")}
                className="rounded-2xl border-2 border-white/70 px-6 py-3 text-base font-bold text-white hover:bg-white/10"
              >
                🔑 Έχω το βιβλίο
              </button>
              <a
                href={BUY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white px-6 py-3 text-base font-bold text-[#3B2170] shadow-lg hover:bg-purple-50"
              >
                🛒 Αγόρασε το βιβλίο
              </a>
            </div>
            <p className="mt-4 text-sm text-white/80">
              Ο κωδικός βρίσκεται στο εσωτερικό εξώφυλλο του βιβλίου.
            </p>
          </div>

          {/* Σήμα του βιβλίου */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[460px] sm:flex-[1_1_320px]">
            <img
              src="/badge-mikroi-ependytes.png"
              alt="Μικροί Επενδυτές, Μεγάλο Μέλλον"
              className="relative z-10 w-full drop-shadow-2xl"
            />
            <div className="absolute left-0 top-6 z-20 hidden rounded-2xl bg-white px-3 py-2 text-sm font-bold shadow-lg sm:block">
              🪙 +{first.coins} νομίσματα
            </div>
            <div className="absolute bottom-10 right-0 z-20 hidden rounded-2xl bg-white px-3 py-2 text-sm font-bold shadow-lg sm:block">
              {first.badge} {first.badgeName}
            </div>
            <div className="absolute bottom-0 left-6 z-20 hidden rounded-2xl bg-white px-3 py-2 text-sm font-bold text-emerald-700 shadow-lg sm:block">
              ✅ Κουίζ 5/5
            </div>
          </div>
        </div>
      </section>

      {/* Αριθμοί */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
          {[
            { n: String(BOOK_CHAPTERS.length), t: "κεφάλαια" },
            { n: "4", t: "νησιά γνώσης" },
            { n: String(TOTAL_COINS), t: "νομίσματα για να μαζέψεις" },
            { n: String(FREE_CHAPTERS), t: "κεφάλαια δωρεάν" },
          ].map((s) => (
            <div key={s.t}>
              <div className="text-4xl font-black" style={{ color: PURPLE }}>{s.n}</div>
              <div className="mt-1 text-sm text-gray-500">{s.t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Τα 4 νησιά */}
      <section id="nisia" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <h2 className="text-center text-3xl font-black sm:text-4xl" style={{ color: PURPLE }}>
          Ο χάρτης της περιπέτειας
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
          Τελείωσε ένα νησί για να ανοίξει το επόμενο. Τα κεφάλαια με την ετικέτα «Δωρεάν» ανοίγουν αμέσως.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ISLANDS.map((island, i) => (
            <div key={island.name} className={`rounded-3xl bg-gradient-to-br ${island.bg} p-5 shadow-sm`}>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-4xl">{island.emoji}</span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-gray-500">Νησί {i + 1}</div>
                  <h3 className="text-lg font-black text-gray-800">{island.name}</h3>
                </div>
              </div>
              <ul className="space-y-2">
                {island.chapters.map((ch) => {
                  const free = ch.id <= FREE_CHAPTERS;
                  return (
                    <li key={ch.id}>
                      <button
                        onClick={() => navigate(free ? `/book/${ch.id}` : "/book-login")}
                        className="flex w-full items-center gap-3 rounded-2xl bg-white/80 px-3 py-2 text-left hover:bg-white"
                      >
                        <span className="text-2xl">{ch.emoji}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs text-gray-500">Κεφάλαιο {ch.id}</span>
                          <span className="block truncate text-sm font-bold text-gray-800">{ch.titleEl}</span>
                        </span>
                        {free ? (
                          <span className="shrink-0 rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-bold text-white">Δωρεάν</span>
                        ) : (
                          <span className="shrink-0 text-lg" title="Χρειάζεται τον κωδικό του βιβλίου">🔑</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Πώς παίζεται */}
      <section id="pos" className="scroll-mt-20 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-black sm:text-4xl" style={{ color: PURPLE }}>Πώς παίζεται;</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded-3xl border-2 border-dashed border-purple-200 p-6 text-center">
                <div className="text-5xl">{s.emoji}</div>
                <div className="mt-3 text-sm font-bold text-purple-500">Βήμα {i + 1}</div>
                <h3 className="text-xl font-black text-gray-800">{s.title}</h3>
                <p className="mt-2 text-gray-600">{s.text}</p>
              </div>
            ))}
          </div>

          {/* Badges */}
          <div className="mt-12 text-center">
            <h3 className="text-xl font-black text-gray-800">Τα badges που σε περιμένουν</h3>
            <div className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-2">
              {BOOK_CHAPTERS.map((c) => (
                <span key={c.id} className="inline-flex items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                  {c.badge} {c.badgeName}
                </span>
              ))}
            </div>
          </div>

          {/* Η Μικρή Αγορά */}
          <div className="mt-12 flex flex-wrap items-center gap-6 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white sm:p-8">
            <div className="text-6xl">🏪</div>
            <div className="min-w-0 flex-[1_1_260px]">
              <h3 className="text-2xl font-black">Η Μικρή Αγορά</h3>
              <p className="mt-1 text-white/90">
                Ένα παιχνίδι για να εφαρμόσεις όσα έμαθες σε πραγματικές καταστάσεις.
              </p>
            </div>
            <button
              onClick={() => navigate("/book-login")}
              className="rounded-2xl bg-white px-6 py-3 font-bold text-emerald-700 hover:bg-emerald-50"
            >
              Σύνδεση για να παίξεις
            </button>
          </div>
        </div>
      </section>

      {/* Για γονείς και εκπαιδευτικούς */}
      <section id="goneis" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <h2 className="text-center text-3xl font-black sm:text-4xl" style={{ color: PURPLE }}>Για γονείς και εκπαιδευτικούς</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="text-3xl">📘</div>
            <h3 className="mt-2 text-lg font-black">Βιβλίο και πλατφόρμα μαζί</h3>
            <p className="mt-2 text-gray-600">
              Το παιδί διαβάζει το βιβλίο και συνεχίζει εδώ με κουίζ και δραστηριότητες. Ο κωδικός στο
              εσωτερικό εξώφυλλο ξεκλειδώνει όλα τα κεφάλαια.
            </p>
            <a
              href={BUY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-bold text-purple-700 hover:underline"
            >
              Αγόρασε το βιβλίο →
            </a>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="text-3xl">🧮</div>
            <h3 className="mt-2 text-lg font-black">Γραμμένο από μαθηματικό</h3>
            <p className="mt-2 text-gray-600">
              Χρήματα, αποταμίευση, τράπεζα, πληθωρισμός και επενδύσεις, με απλά λόγια για παιδιά
              του δημοτικού.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="text-3xl">🏫</div>
            <h3 className="mt-2 text-lg font-black">Για δημοτικά σχολεία</h3>
            <p className="mt-2 text-gray-600">
              Το βιβλίο ταιριάζει σε ολόκληρη τάξη. Δήλωσε ενδιαφέρον για το σχολείο σου.
            </p>
            <a
              href="https://buddy.kidsinbusiness.gr/preregister"
              className="mt-3 inline-block font-bold text-purple-700 hover:underline"
            >
              Δήλωση ενδιαφέροντος →
            </a>
          </div>
        </div>
      </section>

      {/* Η συγγραφέας */}
      <section id="syggrafeas" className="scroll-mt-20 bg-white py-16">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-8 px-4">
          <img
            src="/badge-mikroi-ependytes.png"
            alt=""
            className="mx-auto w-40 shrink-0 sm:w-48"
          />
          <div className="min-w-0 flex-[1_1_320px]">
            <div className="text-sm font-bold text-purple-500">Η συγγραφέας</div>
            <h2 className="text-3xl font-black text-gray-800">Σταυρούλα Αρνιθενού</h2>
            <p className="mt-1 font-semibold text-gray-500">Μαθηματικός MSc</p>
            <p className="mt-3 text-gray-600">
              Έγραψε το «Μικροί Επενδυτές, Μεγάλο Μέλλον» για να μάθουν τα παιδιά να φροντίζουν τα
              χρήματά τους από μικρά. Άκου το μήνυμά της:
            </p>
            <audio controls preload="none" className="mt-4 w-full max-w-md" src={audioSrc}>
              Ο browser σου δεν μπορεί να παίξει τον ήχο.
            </audio>
          </div>
        </div>
      </section>

      {/* Τελική πρόσκληση */}
      <section className="px-4 py-16" style={{ background: PURPLE }}>
        <div className="mx-auto max-w-3xl text-center text-white">
          <h2 className="text-3xl font-black sm:text-4xl">Πάμε στο πρώτο νησί;</h2>
          <p className="mt-3 text-white/85">Το 1ο κεφάλαιο είναι δωρεάν και ανοίγει με ένα κλικ.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate(`/book/${first.id}`)}
              className="rounded-2xl bg-yellow-300 px-6 py-3 font-black text-[#3B2170] hover:bg-yellow-200"
            >
              Ξεκίνα τώρα 🚀
            </button>
            <button
              onClick={() => navigate("/book-login")}
              className="rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10"
            >
              🔑 Έχω το βιβλίο
            </button>
            <a
              href={BUY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-white px-6 py-3 font-bold text-[#3B2170] hover:bg-purple-50"
            >
              🛒 Αγόρασε το βιβλίο
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-white py-8 text-center text-sm text-gray-500">
        <img src="/logo.png" alt="Kids in Business" className="mx-auto mb-3 h-8 w-auto" />
        <p>Βιβλίο «Μικροί Επενδυτές, Μεγάλο Μέλλον» • Σταυρούλα Αρνιθενού, Μαθηματικός MSc</p>
        <p className="mt-2">
          <Link to="/privacy" className="hover:underline">Πολιτική απορρήτου</Link>
        </p>
      </footer>
    </div>
  );
}
