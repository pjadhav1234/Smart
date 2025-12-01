import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import TaskForm from "../components/TaskForm";
import EvaluationList from "../components/EvaluationList";
import EvaluationResult from "../components/EvalutionResult";
import Loader from "../components/Loader";

export default function Dashboard({ session }) {
  const [evaluations, setEvaluations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadEvaluations = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("evaluations")
      .select(
        `
        id,
        score,
        strengths,
        improvements,
        full_report,
        is_full_unlocked,
        created_at,
        tasks:task_id (
          id,
          title
        )
      `
      )
      .order("created_at", { ascending: false });

    if (!error) {
      setEvaluations(data || []);
      if (!selected && data && data.length > 0) {
        setSelected(data[0]);
      }
    } else {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadEvaluations();
  }, []);

  if (loading && evaluations.length === 0) return <Loader full />;

  return (
    <div className="row g-4">
      <div className="col-lg-6">
        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <h5 className="card-title">Submit Coding Task</h5>
            <p className="text-muted small">
              Paste a problem and your solution; AI will evaluate it.
            </p>
            <TaskForm session={session} onEvaluated={loadEvaluations} />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <h5 className="card-title">Past Evaluations</h5>
            <EvaluationList
              evaluations={evaluations}
              selected={selected}
              onSelect={setSelected}
            />
          </div>
        </div>

        {selected && (
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">
                Evaluation Details – {selected.tasks?.title}
              </h5>
              <EvaluationResult evaluation={selected} onUpdated={loadEvaluations} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
