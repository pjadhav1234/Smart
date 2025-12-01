import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Loader from "../components/Loader";
import { formatDate } from "../utils/formatDate";

export default function PastReports() {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("evaluations")
      .select(
        `
        id,
        score,
        strengths,
        improvements,
        is_full_unlocked,
        full_report,
        created_at,
        tasks:task_id(title)
      `
      )
      .order("created_at", { ascending: false });

    if (!error) setEvaluations(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  if (loading) return <Loader full />;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h4 className="card-title mb-3">All Past Reports</h4>
        {evaluations.length === 0 ? (
          <p>No evaluations found. Submit a task from the dashboard.</p>
        ) : (
          <div className="accordion" id="reportsAccordion">
            {evaluations.map((ev, idx) => (
              <div className="accordion-item" key={ev.id}>
                <h2 className="accordion-header" id={`heading-${ev.id}`}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse-${ev.id}`}
                    aria-expanded="false"
                    aria-controls={`collapse-${ev.id}`}
                  >
                    {ev.tasks?.title || "Untitled Task"} | Score:{" "}
                    {ev.score ?? "—"} | {formatDate(ev.created_at)}
                  </button>
                </h2>
                <div
                  id={`collapse-${ev.id}`}
                  className="accordion-collapse collapse"
                  data-bs-parent="#reportsAccordion"
                >
                  <div className="accordion-body">
                    <p>
                      <strong>Strengths:</strong> {ev.strengths || "—"}
                    </p>
                    <p>
                      <strong>Improvements:</strong> {ev.improvements || "—"}
                    </p>
                    {ev.is_full_unlocked ? (
                      <div>
                        <strong>Full Report:</strong>
                        <pre className="small mt-2">
                          {ev.full_report || "No full report stored."}
                        </pre>
                      </div>
                    ) : (
                      <p className="small text-muted">
                        Full report locked. Unlock from Payment page or
                        evaluation card.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
