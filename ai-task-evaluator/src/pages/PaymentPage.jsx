import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Loader from "../components/Loader";
import { formatDate } from "../utils/formatDate";

export default function PaymentPage() {
  const [lockedEvals, setLockedEvals] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLocked = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("evaluations")
      .select(
        `
        id,
        score,
        is_full_unlocked,
        created_at,
        tasks:task_id (
          title
        )
      `
      )
      .eq("is_full_unlocked", false)
      .order("created_at", { ascending: false });

    if (!error) setLockedEvals(data || []);
    setLoading(false);
  };

  const mockPay = async (evalId) => {
    // fake payment
    await supabase
      .from("evaluations")
      .update({ is_full_unlocked: true })
      .eq("id", evalId);
    loadLocked();
  };

  useEffect(() => {
    loadLocked();
  }, []);

  if (loading) return <Loader full />;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h4 className="card-title mb-3">Payment & Unlock</h4>
        <p className="text-muted small">
          This is a demo payment page. Clicking "Pay & Unlock" will mark
          evaluations as unlocked in the database (no real money).
        </p>

        {lockedEvals.length === 0 ? (
          <p className="mb-0">No locked reports. All your reports are unlocked 🎉</p>
        ) : (
          <div className="list-group">
            {lockedEvals.map((ev) => (
              <div
                key={ev.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <div className="fw-semibold">
                    {ev.tasks?.title || "Untitled Task"}
                  </div>
                  <div className="small text-muted">
                    Score: {ev.score ?? "—"} | {formatDate(ev.created_at)}
                  </div>
                </div>
                <button
                  className="btn btn-sm btn-success"
                  onClick={() => mockPay(ev.id)}
                >
                  Pay & Unlock (Demo)
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
