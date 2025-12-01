import { formatDate } from "../utils/formatDate";

export default function EvaluationList({ evaluations, selected, onSelect }) {
  if (!evaluations || evaluations.length === 0) {
    return <p className="text-muted mb-0">No evaluations yet.</p>;
  }

  return (
    <div className="list-group small mb-2" style={{ maxHeight: 220, overflowY: "auto" }}>
      {evaluations.map((ev) => (
        <button
          key={ev.id}
          type="button"
          className={
            "list-group-item list-group-item-action d-flex justify-content-between align-items-center " +
            (selected?.id === ev.id ? "active" : "")
          }
          onClick={() => onSelect(ev)}
        >
          <div>
            <div className="fw-semibold">
              {ev.tasks?.title || "Untitled Task"}
            </div>
            <div className="small">
              Score: {ev.score ?? "—"} | {formatDate(ev.created_at)}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
