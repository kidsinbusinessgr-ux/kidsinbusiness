import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

// The page a parent opens from the confirmation email (/book-consent?t=<token>).
// See supabase/migrations/20261210120000_book_parent_consent.sql.

type Info = { child_name: string; child_age: number | null; consent_status: string };
type State = "loading" | "unknown" | "ask" | "given" | "refused" | "error";

export default function BookConsent() {
  const [params] = useSearchParams();
  const token = params.get("t") ?? "";
  const [info, setInfo] = useState<Info | null>(null);
  const [state, setState] = useState<State>("loading");
  const [busy, setBusy] = useState(false);
  const [confirmRefuse, setConfirmRefuse] = useState(false);

  useEffect(() => {
    if (!token) return setState("unknown");
    (supabase as any)
      .rpc("get_book_consent", { p_token: token })
      .then(({ data, error }) => {
        const row = Array.isArray(data) ? (data[0] as Info | undefined) : undefined;
        if (error) return setState("error");
        if (!row) return setState("unknown");
        setInfo(row);
        setState(row.consent_status === "given" ? "given" : "ask");
      });
  }, [token]);

  const decide = async (agree: boolean) => {
    setBusy(true);
    const { data, error } = await (supabase as any).rpc("decide_book_consent", { p_token: token, p_agree: agree });
    setBusy(false);
    if (error) return setState("error");
    setState(data === "given" ? "given" : data === "refused" ? "refused" : "unknown");
  };

  const box = (children: React.ReactNode) => (
    <div className="min-h-screen bg-[#FFFBF2] py-12 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-sm p-8 text-sm text-gray-600 leading-relaxed">
        <img src="/logo.png" alt="Kids in Business" style={{ height: 40 }} className="mb-6" />
        {children}
      </div>
    </div>
  );

  if (state === "loading") return box(<p>Φόρτωση…</p>);
  if (state === "error") return box(<p>Παρουσιάστηκε πρόβλημα. Δοκιμάστε ξανά σε λίγο.</p>);
  if (state === "unknown")
    return box(
      <>
        <h1 className="text-xl font-black text-[#4B2A86] mb-3">Ο σύνδεσμος δεν ισχύει</h1>
        <p>
          Ίσως έχουν ήδη σβηστεί τα στοιχεία ή έχουν περάσει 14 ημέρες. Για οποιαδήποτε ερώτηση γράψτε μας στο
          kidsinbusinessgr@gmail.com.
        </p>
      </>,
    );
  if (state === "given")
    return box(
      <>
        <h1 className="text-xl font-black text-[#4B2A86] mb-3">Ευχαριστούμε! ✅</h1>
        <p>
          Η επιβεβαίωσή σας καταγράφηκε. Μπορείτε να ζητήσετε τη διαγραφή των στοιχείων οποιαδήποτε στιγμή, γράφοντάς μας στο
          kidsinbusinessgr@gmail.com.
        </p>
      </>,
    );
  if (state === "refused")
    return box(
      <>
        <h1 className="text-xl font-black text-[#4B2A86] mb-3">Τα στοιχεία σβήστηκαν</h1>
        <p>
          Σβήσαμε το όνομα, την ηλικία και το email και κλείσαμε την πρόσβαση στο βιβλίο από τη συσκευή του παιδιού. Αν θέλετε
          αργότερα να ξαναμπεί, αρκεί να γράψει πάλι τον κωδικό του βιβλίου.
        </p>
      </>,
    );

  return box(
    <>
      <h1 className="text-xl font-black text-[#4B2A86] mb-3">Επιβεβαίωση γονέα</h1>
      <p className="mb-3">
        Το παιδί σας άνοιξε την ψηφιακή πλατφόρμα του βιβλίου «Μικροί Επενδυτές, Μεγάλο Μέλλον». Κρατάμε μόνο:
      </p>
      <ul className="list-disc list-inside mb-3 space-y-1">
        <li>
          το όνομα: <b className="text-gray-800">{info?.child_name}</b>
        </li>
        {info?.child_age != null && (
          <li>
            την ηλικία: <b className="text-gray-800">{info.child_age}</b>
          </li>
        )}
        <li>το email σας.</li>
      </ul>
      <p className="mb-6">
        Η πρόοδος του παιδιού μένει μόνο στη συσκευή του. Δε δείχνουμε διαφημίσεις και δε χρησιμοποιούμε τεχνητή νοημοσύνη.
        Διαβάστε όλη την{" "}
        <Link to="/privacy" className="text-[#4B2A86] underline">
          Πολιτική Απορρήτου
        </Link>
        .
      </p>
      {!confirmRefuse ? (
        <div className="flex flex-wrap gap-3">
          <button
            disabled={busy}
            onClick={() => decide(true)}
            className="rounded-xl bg-[#4B2A86] px-5 py-3 font-bold text-white disabled:opacity-60"
          >
            Συμφωνώ
          </button>
          <button
            disabled={busy}
            onClick={() => setConfirmRefuse(true)}
            className="rounded-xl border-2 border-[#4B2A86] px-5 py-3 font-bold text-[#4B2A86] disabled:opacity-60"
          >
            Δε συμφωνώ
          </button>
        </div>
      ) : (
        <div className="rounded-xl bg-[#FFF4D6] p-4">
          <p className="mb-3 text-gray-800">
            Θα σβήσουμε τα στοιχεία και θα κλείσει η πρόσβαση στο βιβλίο από τη συσκευή του παιδιού. Είστε σίγουροι;
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              disabled={busy}
              onClick={() => decide(false)}
              className="rounded-xl bg-[#4B2A86] px-5 py-3 font-bold text-white disabled:opacity-60"
            >
              Ναι, σβήστε τα
            </button>
            <button
              disabled={busy}
              onClick={() => setConfirmRefuse(false)}
              className="rounded-xl border-2 border-[#4B2A86] px-5 py-3 font-bold text-[#4B2A86]"
            >
              Πίσω
            </button>
          </div>
        </div>
      )}
    </>,
  );
}
