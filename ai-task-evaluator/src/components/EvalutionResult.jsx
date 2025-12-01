import { supabase } from "../lib/supabaseClient";
import { useState } from "react";

export default function EvaluationResult({ evaluation, onUpdated }) {
  const [current, setCurrent] = useState(evaluation);
  const [loading, setLoading] = useState(false);

  const unlock = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("evaluations")
      .update({ is_full_unlocked: true })
      .eq("id", current.id)
      .select()
      .single();
    if (!error) {
      setCurrent(data);
      onUpdated?.();
    }
    setLoading(false);
  };

  return (
    <div className="small">
      <p>
        <strong>Score:</strong> {current.score ?? "—"}
      </p>
      <p>
        <strong>Strengths:</strong> {current.strengths || "—"}
      </p>
      <p>
        <strong>Improvements:</strong> {current.improvements || "—"}
      </p>

      {!current.is_full_unlocked && (
        <div className="alert alert-info py-2">
          <div className="d-flex justify-content-between align-items-center">
            <span className="me-2">
              Full detailed report is locked. Unlock to view complete AI
              feedback.
            </span>
            <button
              className="btn btn-sm btn-outline-primary"
              disabled={loading}
              onClick={unlock}
            >
              {loading ? "Unlocking..." : "Pay & Unlock (Demo)"}
            </button>
          </div>
        </div>
      )}

      {current.is_full_unlocked && current.full_report && (
        <div className="mt-2">
          <strong>Full Report:</strong>
          <pre className="mt-1 p-2 bg-light border rounded">
            {current.full_report}
          </pre>
        </div>
      )}
    </div>
  );
}
