import { formatDate } from "../utils/formatDate";

export default function EvaluationList({ evaluations, selected, onSelect }) {
  if (!evaluations || evaluations.length === 0) {
    return <p className="text-muted mb-0">No evaluations yet.</p>;
  }

  return (
    <div
  className="list-group small shadow-sm border rounded"
  style={{ maxHeight: 250, overflowY: "auto" }}
>
  {evaluations.map((ev) => (
    <button
      key={ev.id}
      className={`list-group-item list-group-item-action ${
        selected?.id === ev.id ? "active" : ""
      }`}
      onClick={() => onSelect(ev)}
    >
      <div className="fw-semibold">
        <i className="bi bi-file-earmark-code me-1"></i>
        {ev.tasks?.title}
      </div>

      <div className="text-muted small">
        <i className="bi bi-star-fill text-warning me-1"></i>
        Score: {ev.score}
        <span className="ms-2">
          <i className="bi bi-clock-history me-1"></i>
          {formatDate(ev.created_at)}
        </span>
      </div>
    </button>
  ))}
</div>

  );
}
