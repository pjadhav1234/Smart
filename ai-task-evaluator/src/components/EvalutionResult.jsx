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
  <div className="card shadow-sm border-0 p-3">
  <h5 className="fw-bold text-primary">
    <i className="bi bi-graph-up-arrow me-2"></i>
    Evaluation Result
  </h5>

  <hr />

  <p>
    <strong>Score:</strong> 
    <span className="badge bg-success ms-2">{current.score}</span>
  </p>

  <p>
    <strong>Strengths:</strong>
    <br />
    <span className="text-muted">{current.strengths || "—"}</span>
  </p>

  <p>
    <strong>Improvements:</strong>
    <br />
    <span className="text-muted">{current.improvements || "—"}</span>
  </p>

  {!current.is_full_unlocked && (
    <div className="alert alert-info d-flex justify-content-between align-items-center">
      <span className="me-2">Full detailed report is locked.</span>
      <button className="btn btn-primary btn-sm" onClick={unlock}>
        {loading ? "Unlocking..." : "Unlock Full Report"}
      </button>
    </div>
  )}

  {current.is_full_unlocked && current.full_report && (
    <div className="mt-3">
      <strong>Full AI Report</strong>
      <pre className="bg-light p-3 border rounded mt-2">{current.full_report}</pre>
    </div>
  )}
</div>

  );
}
